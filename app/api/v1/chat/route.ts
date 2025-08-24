import {
  appendResponseMessages,
  smoothStream,
  streamText,
  ToolSet,
  createDataStream,
  tool,
} from "ai";
import { GoogleGenerativeAIProviderOptions } from "@ai-sdk/google";
import { OpenRouterProviderOptions } from "@openrouter/ai-sdk-provider";
import { getModel } from "@/lib/models";
import { generateImageTool, webSearchTool, memoryTool } from "@/lib/tools";
import { getServerToolkit } from "@/lib/toolkits";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";
import { AnthropicProviderOptions } from "@ai-sdk/anthropic";
import { OpenAIResponsesProviderOptions } from "@ai-sdk/openai";
import { BodyRequest } from "@/components/chat";
import {
  createResumableStreamContext,
  type ResumableStreamContext,
} from "resumable-stream";
import { after } from "next/server";
import { differenceInSeconds } from "date-fns";
import { z } from "zod";

export const maxDuration = 60;

const client = new ConvexHttpClient(
  process.env.NEXT_PUBLIC_CONVEX_URL as string
);

let globalStreamContext: ResumableStreamContext | null = null;

function getStreamContext() {
  if (!globalStreamContext) {
    try {
      // Only create resumable stream context if Redis URL is properly configured
      if (!process.env.REDIS_URL) {
        console.log(" > Resumable streams are disabled - REDIS_URL not configured");
        return null;
      }

      globalStreamContext = createResumableStreamContext({
        waitUntil: after,
      });
      console.log(" > Resumable streams enabled with Redis");
    } catch (error) {
      console.log(" > Resumable streams disabled due to Redis connection error:", (error as Error).message);
      // Don't throw the error, just disable resumable streams
      globalStreamContext = null;
    }
  }

  return globalStreamContext;
}

function generateUniqueId() {
  return crypto.randomUUID();
}

export async function POST(req: Request) {
  const {
    messages,
    search,
    model,
    generateImage,
    memory,
    apiKey,
    toolsApiKey,
    chatId,
    message,
    imageGenModel,
  }: BodyRequest = await req.json();

  const token = await convexAuthNextjsToken();
  if (!token) {
    console.error("No authentication token found");
    return new Response(
      JSON.stringify({
        error: "Authentication required",
        details: "Please refresh the page and sign in again"
      }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  client.setAuth(token);

  let tools: ToolSet = {};

  try {
    const mdlConfig = getModel(model, apiKey);

    if (!mdlConfig) {
      console.error("Model configuration not found for model:", model);
      return new Response(
        JSON.stringify({ error: "Model not found", details: `Model ${model} is not available` }),
        {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    if (search && mdlConfig.supportsWebSearch) {
      try {
        tools = {
          ...tools,
          webSearch: webSearchTool(),
        };
        console.log("✅ Exa web search tool added successfully");
      } catch (error) {
        console.warn("❌ Web search tool not available:", (error as Error).message);
        // Continue without web search tool if API key is not set
      }
    } else {
      console.log("🚫 Search not enabled or model doesn't support web search");
    }

    console.log("🛠️ Available tools:", Object.keys(tools));
    console.log("🔍 Search enabled:", search);
    console.log("🖼️ Generate image:", generateImage, "| Tools API key:", toolsApiKey);
    console.log("📝 Last user message:", message?.content?.slice(0, 100));

    if (generateImage) {
      const attachmentUrl = message?.experimental_attachments?.find(
        (attachment) => attachment.contentType?.startsWith("image/")
      )?.url;

      tools = {
        ...tools,
        generateImage: generateImageTool(
          toolsApiKey?.runware as string,
          imageGenModel,
          attachmentUrl
        ),
      };
    }

    if (memory) {
      tools = {
        ...tools,
        memory: memoryTool(),
      };
    }

    // Define available toolkits based on enabled tools
    const toolkits = [];
    if (search && mdlConfig.supportsWebSearch) {
      toolkits.push({ id: 'web-search' });
    }
    if (generateImage) {
      toolkits.push({ id: 'image-generation' });
    }
    if (memory) {
      toolkits.push({ id: 'memory' });
    }

    // Collect toolkit system prompts
    const toolkitSystemPrompts = await Promise.all(
      toolkits.map(async ({ id }) => {
        const toolkit = getServerToolkit(id);
        return toolkit.systemPrompt;
      }),
    );

    console.log("🧰 Active toolkits:", toolkits.map(t => t.id));
    console.log("📝 Toolkit system prompts collected:", toolkitSystemPrompts.length);

    // Save the user message first
    const { success, data: userMessageId } = await client.mutation(
      api.message.createMessage,
      {
        chatId: chatId as Id<"chat">,
        content: message?.content as string,
        role: "user",
        parts: JSON.stringify(message?.parts || []),
        attachments: message?.experimental_attachments
          ? message?.experimental_attachments?.map((attachment) => ({
              url: attachment.url,
              name: attachment.name || "",
              contentType: attachment.contentType || "",
            }))
          : undefined,
        id: message.id,
        // User messages don't have a generating model
        generatedByModel: undefined,
      }
    );

    if (!success || !userMessageId) {
      console.error("Failed to save user message:", userMessageId);
      return new Response(
        JSON.stringify({ error: "Failed to save user message", details: "Database error occurred" }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    message.id = userMessageId;

    // Generate a unique stream ID
    const streamId = generateUniqueId();
    console.log("Creating new stream with ID:", streamId);

    // Save the stream ID to the database
    await client.mutation(api.chat.createStreamId, {
      streamId,
      chatId: chatId as Id<"chat">,
    });

    const stream = createDataStream({
      execute: (dataStream) => {
        const result = streamText({
          model: mdlConfig.model,
          system: `You are Incligen, an intelligent assistant optimized for fast, smooth responses.

## Core Principles
- **Performance First**: Generate responses quickly and efficiently
- **Clear Communication**: Use clear, direct language
- **Visual Excellence**: Use formatting to enhance understanding

## Response Guidelines
- Start with key information immediately
- Use markdown formatting consistently
- Break complex topics into digestible sections
- Provide actionable insights when appropriate

## Math & Diagrams
- Inline math: $E = mc^2$
- Block math: $$\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}$$
- Create diagrams only when explicitly requested
- Use standard mermaid syntax with proper arrows

${search && tools.webSearch ? "\n## Web Search\nUse webSearch tool for current information. Search immediately when users ask for news or current data." : ""}

${generateImage ? "\n## Image Generation\nCreate images based on prompts. Images display automatically." : ""}

${toolkitSystemPrompts.length > 0 ? "\n## Active Tools\n" + toolkitSystemPrompts.join("\n") : ""}

Focus on fast, valuable responses that enhance user experience.`,
          messages,
          maxTokens: 1500,
          experimental_transform: [smoothStream({ chunking: "word" })],
          tools: tools,
          maxSteps: 3,
          experimental_generateMessageId: generateUniqueId,
          providerOptions: {
            ...(mdlConfig.canReason && {
              google: {
                thinkingConfig: {
                  thinkingBudget: 1024,
                  includeThoughts: true,
                },
              } satisfies GoogleGenerativeAIProviderOptions,

              openrouter: {
                reasoning: {
                  effort: "medium",
                },
              } satisfies OpenRouterProviderOptions,

              anthropic: {
                thinking: {
                  type: "enabled",
                  budgetTokens: 1024,
                },
              } satisfies AnthropicProviderOptions,

              openai: {
                reasoningSummary: "detailed",
                reasoningEffort: "medium",
              } satisfies OpenAIResponsesProviderOptions,
            }),
          },
          headers: {
            ...(mdlConfig.canReason && {
              "anthropic-beta": "interleaved-thinking-2025-05-14",
            }),
          },

          onFinish: async ({ response }) => {
            const [, assistantMessage] = appendResponseMessages({
              messages: [message],
              responseMessages: response.messages,
            });
            const toolInvocations = assistantMessage.parts?.filter(
              (p) => p.type === "tool-invocation"
            );
            const generateImageToolInvocation = toolInvocations?.filter(
              (p) => p.toolInvocation?.toolName === "generateImage"
            );

            const allStorageIds =
              generateImageToolInvocation?.flatMap(
                // @ts-expect-error
                (p) => p.toolInvocation?.result?.storageIds || []
              ) || [];

            try {
              const { success, data: assistantMessageId } =
                await client.mutation(api.message.createMessage, {
                  chatId: chatId as Id<"chat">,
                  content:
                    assistantMessage.content.trim() !== ""
                      ? assistantMessage.content
                      : "Some error occurred during the generation of the response, regenerate the response.",
                  role: "assistant",
                  parts: JSON.stringify(assistantMessage.parts || []),
                  storageIds:
                    allStorageIds.length > 0 ? allStorageIds : undefined,
                  attachments:
                    assistantMessage.experimental_attachments?.map(
                      (attachment) => ({
                        url: attachment.url,
                        name: attachment.name || "",
                        contentType: attachment.contentType || "",
                      })
                    ) || [],
                  id: assistantMessage.id,
                  // Store the model that generated this assistant message
                  generatedByModel: model,
                });

              if (!success || !assistantMessageId) {
                console.error(
                  "Failed to save assistant message:",
                  assistantMessageId
                );
                throw new Error("Failed to save assistant message");
              }
              assistantMessage.id = assistantMessageId;
              console.log("token", token);
            } catch (error) {
              console.error("Error saving message:", error);
              throw new Error(
                error instanceof Error
                  ? error.message
                  : "Failed to save message"
              );
            }
          },
        });

        result.consumeStream();

        result.mergeIntoDataStream(dataStream, {
          sendReasoning: true,
        });
      },
      onError: (error) => {
        console.error('Stream error occurred:', error);

        // Provide more specific error messages based on error type
        if (error instanceof Error) {
          if (error.message.includes('API key')) {
            return "API key is missing or invalid. Please check your configuration.";
          } else if (error.message.includes('Model not found')) {
            return "The selected model is not available. Please try a different model.";
          } else if (error.message.includes('Unauthorized')) {
            return "Authentication failed. Please refresh the page and try again.";
          } else if (error.message.includes('Network') || error.message.includes('fetch')) {
            return "Network connection error. Please check your internet connection and try again.";
          } else if (error.message.includes('mermaid') || error.message.includes('diagram')) {
            return "Error generating diagram. Please check the diagram syntax and try again.";
          } else {
            return `Error: ${error.message}`;
          }
        }

        return "An unexpected error occurred. Please try again.";
      },
    });

    const streamContext = getStreamContext();

    if (streamContext) {
      console.log("Using resumable stream context for stream:", streamId);
      return new Response(
        await streamContext.resumableStream(streamId, () => stream)
      );
    } else {
      console.log("No stream context available, using regular stream");
      return new Response(stream);
    }
  } catch (error) {
    console.error("Error processing request:", error);
    console.error("Error stack:", error instanceof Error ? error.stack : 'No stack trace');

    let errorMessage = "An error occurred while processing your request";
    let statusCode = 400;

    if (error instanceof Error) {
      console.error("Error details:", {
        message: error.message,
        name: error.name,
        cause: error.cause
      });
      errorMessage = error.message;

      // Set appropriate status codes based on error type
      if (error.message.includes("API key")) {
        statusCode = 401;
      } else if (error.message.includes("Model not found")) {
        statusCode = 404;
      } else if (error.message.includes("Unauthorized")) {
        statusCode = 401;
      } else if (error.message.includes("Failed to save")) {
        statusCode = 500;
      } else if (error.message.includes("AggregateError") ||
                 error.message.includes("internalConnectMultiple") ||
                 error.message.includes("ECONNREFUSED") ||
                 error.message.includes("ENOTFOUND")) {
        errorMessage = "Network connection error. Please check your internet connection and try again.";
        statusCode = 503; // Service Unavailable
      }
    }

    return new Response(
      JSON.stringify({
        error: errorMessage,
        details: error instanceof Error ? error.stack : "Unknown error"
      }),
      {
        status: statusCode,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

// export async function GET(request: Request) {
//   const streamContext = getStreamContext();
//   const resumeRequestedAt = new Date();

//   if (!streamContext) {
//     return new Response(null, { status: 204 });
//   }

//   const { searchParams } = new URL(request.url);
//   const chatId = searchParams.get("chatId");

//   if (!chatId) {
//     return new Response(null, { status: 204 });
//   }

//   const token = await convexAuthNextjsToken();
//   if (!token) {
//     console.log("❌ No auth token for resumption");
//     return new Response(null, { status: 204 });
//   }

//   client.setAuth(token);

//   try {
//     console.log("🔍 Checking chat access for:", chatId);

//     // Get the chat to verify access
//     const chatQuery = await client.query(api.chat.getChatById, {
//       chatId: chatId as Id<"chat">,
//     });

//     if (!chatQuery.success || !chatQuery.data) {
//       console.log("❌ Chat not found or access denied");
//       return new Response(null, { status: 404 });
//     }

//     console.log("✅ Chat found, checking for stream IDs");

//     // Get stream IDs for this chat
//     const streamIdsQuery = await client.query(api.chat.getStreamIdsByChatId, {
//       chatId: chatId as Id<"chat">,
//     });

//     if (
//       !streamIdsQuery.success ||
//       !streamIdsQuery.data ||
//       streamIdsQuery.data.length === 0
//     ) {
//       console.log("❌ No streams found for chat:", chatId);
//       return new Response(null, { status: 404 });
//     }

//     const recentStreamId = streamIdsQuery.data.at(-1);
//     console.log("🔍 Recent stream ID:", recentStreamId);

//     if (!recentStreamId) {
//       console.log("❌ No recent stream found");
//       return new Response(null, { status: 404 });
//     }

//     console.log("📡 Attempting to resume stream:", recentStreamId);

//     const emptyDataStream = createDataStream({
//       execute: () => {},
//     });

//     const stream = await streamContext.resumableStream(
//       recentStreamId,
//       () => emptyDataStream
//     );

//     /*
//      * For when the generation is streaming during SSR
//      * but the resumable stream has concluded at this point.
//      */
//     if (!stream) {
//       console.log("❌ No active stream found, checking for completed message");

//       const messagesQuery = await client.query(api.message.getMessages, {
//         chatId: chatId as Id<"chat">,
//       });

//       if (!messagesQuery.success || !messagesQuery.data) {
//         console.log("❌ No messages found");
//         return new Response(emptyDataStream, { status: 200 });
//       }

//       const mostRecentMessage = messagesQuery.data.at(-1);

//       if (!mostRecentMessage) {
//         console.log("❌ No recent message found");
//         return new Response(emptyDataStream, { status: 200 });
//       }

//       if (mostRecentMessage.role !== "assistant") {
//         console.log("❌ Most recent message is not assistant");
//         return new Response(emptyDataStream, { status: 200 });
//       }

//       const messageCreatedAt = new Date(mostRecentMessage._creationTime);
//       const timeDiff = differenceInSeconds(resumeRequestedAt, messageCreatedAt);

//       if (timeDiff > 15) {
//         console.log("❌ Message too old:", timeDiff, "seconds");
//         return new Response(emptyDataStream, { status: 200 });
//       }

//       console.log("✅ Returning completed message as restored stream");
//       const restoredStream = createDataStream({
//         execute: (buffer) => {
//           buffer.writeData({
//             type: "append-message",
//             message: JSON.stringify({
//               id: mostRecentMessage._id,
//               role: mostRecentMessage.role,
//               content: mostRecentMessage.content,
//               parts: mostRecentMessage.parts
//                 ? JSON.parse(mostRecentMessage.parts)
//                 : [],
//               experimental_attachments: mostRecentMessage.attachments || [],
//               createdAt: new Date(mostRecentMessage._creationTime),
//             }),
//           });
//         },
//       });

//       return new Response(restoredStream, { status: 200 });
//     }

//     console.log("✅ Returning active resumable stream");
//     return new Response(stream, { status: 200 });
//   } catch (error) {
//     console.error("❌ Error in GET /api/v1/chat:", error);
//     return new Response("Internal Server Error", { status: 500 });
//   }
// }