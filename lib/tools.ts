import { ImageGenModelId } from "@/config/models";
import { api } from "@/convex/_generated/api";
import Exa from "exa-js";
import { tool } from "ai";
import { fetchAction } from "convex/nextjs";
import { z } from "zod";

export function webSearchTool() {
  const exaApiKey = process.env.EXA_API_KEY;
  if (!exaApiKey) {
    throw new Error("EXA_API_KEY is not set");
  }

  let exa;
  try {
    exa = new Exa(exaApiKey);
    console.log('✅ EXA client initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize EXA client:', error);
    throw new Error(`Failed to initialize EXA client: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  return tool({
    description: "MANDATORY tool for searching current web information. Use this tool for ANY request involving current information, news, or specific websites. Can search firstpost.com, BBC, CNN, and any other website. ALWAYS use this tool when users ask for current information or news from any source.",
    parameters: z.object({
      query: z.string().min(1).max(200).describe("Search query - include website names like 'firstpost latest news' or 'firstpost.com news' for site-specific searches"),
      type: z.enum(["neural", "keyword"]).default("neural").describe("Search type - neural for semantic search, keyword for exact matches"),
      category: z.enum(["news", "research", "general"]).default("news").describe("Content category - use 'news' for news sites like firstpost"),
    }),




    execute: async ({ query, type, category }) => {
      console.log(`🔍 Starting web search:`, { query, type, category });
      console.log(`🔑 EXA API Key status:`, exaApiKey ? 'Present' : 'Missing');
      
      // Early validation
      if (!query || query.trim().length === 0) {
        throw new Error('Search query cannot be empty');
      }
      
      if (!exaApiKey || exaApiKey === 'your_new_exa_api_key_here') {
        throw new Error('EXA_API_KEY is not configured. Please get a valid API key from https://dashboard.exa.ai/ and add it to your .env.local file.');
      }
      
      try {
        const searchOptions: any = {
          numResults: 8, // Request 8 results to ensure we get at least 5 quality results
          text: { maxCharacters: 1500 },
          highlights: true,
          summary: true,
          autoprompt: true,
        };

        // Add date filter for news category (last 7 days)
        if (category === "news") {
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          searchOptions.startPublishedDate = sevenDaysAgo.toISOString().split('T')[0];
        }

        const response = type === "neural"
          ? await exa.searchAndContents(query, searchOptions)
          : await exa.search(query, searchOptions);

        // Filter and process results to ensure quality
        let processedResults = response.results
          .filter((result: any) => result.title && result.url) // Ensure basic required fields
          .map((result: any) => ({
            title: result.title,
            url: result.url,
            content: result.text?.slice(0, 1500) || "",
            publishedDate: result.publishedDate,
            image: result.image,
            favicon: result.favicon,
            score: result.score,
            author: result.author,
          }));

        // If we have fewer than 5 results, try multiple fallback strategies
        if (processedResults.length < 5) {
          console.log(`🔄 Only ${processedResults.length} results found, trying fallback strategies...`);

          const fallbackStrategies = [
            // Strategy 1: Broader search with more results
            {
              name: "broader-search",
              options: {
                ...searchOptions,
                numResults: 15,
                autoprompt: false,
              }
            },
            // Strategy 2: Keyword search if we used neural
            ...(type === "neural" ? [{
              name: "keyword-search",
              options: {
                ...searchOptions,
                numResults: 10,
              },
              searchType: "keyword" as const
            }] : []),
            // Strategy 3: Remove date filter if it was applied
            ...(category === "news" ? [{
              name: "no-date-filter",
              options: {
                numResults: 12,
                text: { maxCharacters: 1500 },
                highlights: true,
                summary: true,
                autoprompt: true,
              }
            }] : [])
          ];

          for (const strategy of fallbackStrategies) {
            try {
              console.log(`   Trying ${strategy.name}...`);

              const fallbackResponse = (strategy as any).searchType === "keyword"
                ? await exa.search(query, strategy.options)
                : type === "neural"
                ? await exa.searchAndContents(query, strategy.options)
                : await exa.search(query, strategy.options);

              const fallbackResults = fallbackResponse.results
                .filter((result: any) => result.title && result.url)
                .map((result: any) => ({
                  title: result.title,
                  url: result.url,
                  content: result.text?.slice(0, 1500) || "",
                  publishedDate: result.publishedDate,
                  image: result.image,
                  favicon: result.favicon,
                  score: result.score,
                  author: result.author,
                }));

              if (fallbackResults.length >= 5) {
                console.log(`✅ ${strategy.name} found ${fallbackResults.length} results`);
                return {
                  results: fallbackResults.slice(0, 8) // Return up to 8 results
                };
              } else if (fallbackResults.length > processedResults.length) {
                console.log(`📈 ${strategy.name} improved results: ${fallbackResults.length} vs ${processedResults.length}`);
                processedResults = fallbackResults; // Use better results
              }
            } catch (fallbackError) {
              console.warn(`❌ ${strategy.name} failed:`, fallbackError);
            }
          }
        }

        // Ensure we return at least the results we have, with a minimum target of 5
        const finalResults = processedResults.length >= 5
          ? processedResults.slice(0, 8) // Return up to 8 results if we have at least 5
          : processedResults; // Return all results if we have fewer than 5

        console.log(`🔍 Search Results Summary for "${query}":`);
        console.log(`   - Initial results: ${response.results.length}`);
        console.log(`   - Processed results: ${processedResults.length}`);
        console.log(`   - Final results returned: ${finalResults.length}`);

        if (finalResults.length < 5) {
          console.warn(`⚠️ Warning: Only ${finalResults.length} results available (target: 5+)`);
        }

        return {
          results: finalResults
        };
      } catch (error) {
        console.error("Error during Exa web search:", error);
        console.error("Error details:", {
          message: error instanceof Error ? error.message : String(error),
          stack: error instanceof Error ? error.stack : undefined,
          apiKey: exaApiKey ? "Present" : "Missing",
          query,
          type,
          category
        });
        
        // Provide more specific error message
        if (error instanceof Error && (error.message.includes('API key') || error.message.includes('x-api-key') || error.message.includes('invalid'))) {
          throw new Error(`Web search failed: Invalid EXA API key. Please get a valid API key from https://dashboard.exa.ai/ and update your .env.local file.`);
        }
        if (error instanceof Error && error.message.includes('network')) {
          throw new Error(`Web search failed: Network error. Please check your internet connection.`);
        }
        if (error instanceof Error && error.message.includes('rate limit')) {
          throw new Error(`Web search failed: Rate limit exceeded. Please try again later.`);
        }
        
        throw new Error(`Web search failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    },
  });
}

export function generateImageTool(
  apiKey: string,
  imageGenModel: ImageGenModelId,
  attachmentUrl: string | undefined = undefined
) {
  return tool({
    description: "Generate and transform an image based on a prompt",
    parameters: z.object({
      prompt: z.string().min(1).describe("The image generation prompt"),
    }),
    execute: async ({ prompt }) => {
      const { success, data, message } = await fetchAction(
        api.image.generateAndStore,
        {
          prompt,
          apiKey,
          imageGenModel,
          attachmentUrl,
        }
      );

      if (!success) {
        console.error("Image generation failed:", data);
        throw new Error(message || "Image generation failed");
      }

      if (!data || !data.imagesUrls || data.imagesUrls.length === 0) {
        throw new Error("No images generated");
      }

      return {
        imagesUrls: data.imagesUrls,
        storageIds: data.storageIds,
        message: "Image generated successfully",
      };
    },
  });
}

export function memoryTool() {
  return tool({
    description: "Create interactive memory items like code snippets, HTML pages, or documents",
    parameters: z.object({
      title: z.string().min(1).max(100).describe("The title of the memory item"),
      type: z.enum(["code", "html", "markdown", "text"]).describe("The type of memory item to create"),
      content: z.string().min(1).describe("The content of the memory item"),
      language: z.string().optional().describe("Programming language for code memory items"),
    }),
    execute: async ({ title, type, content, language }) => {
      try {
        // For now, this is a placeholder implementation
        // In a full implementation, this would store the memory item and return a reference
        return {
          id: `memory_${Date.now()}`,
          title,
          type,
          content,
          language,
          message: `Memory "${title}" created successfully`,
          createdAt: new Date().toISOString(),
        };
      } catch (error) {
        console.error("Error creating memory:", error);
        throw new Error("Failed to create memory");
      }
    },
  });
}

// Legacy alias for backward compatibility
export const artifactsTool = memoryTool;
