"use client";

import React from "react";
import { IconWorld, IconSearch } from "@tabler/icons-react";
import { ToolkitCard, ResultsList } from "@/components/toolkit-card";

interface SearchResult {
  title: string;
  url: string;
  description: string;
  content: string;
  score: number;
  highlights?: string[];
  publishedDate?: string;
  author?: string;
  favicon?: string;
  image?: string;
}

interface EnhancedSearchResultsProps {
  results: SearchResult[];
  toolInvocation?: {
    state: "call" | "partial-call" | "result";
  };
  className?: string;
}

export function EnhancedSearchResults({ 
  results, 
  toolInvocation = { state: "result" },
  className 
}: EnhancedSearchResultsProps) {
  if (!results || results.length === 0) {
    return null;
  }

  // Transform search results to match the ResultsList format
  const transformedResults = results.map(result => ({
    title: result.title,
    url: result.url,
    snippet: result.description || result.content?.slice(0, 150) + "...",
    content: result.content,
    score: result.score,
    publishedDate: result.publishedDate,
    author: result.author,
    favicon: result.favicon,
    image: result.image,
  }));

  const webSearchToolkit = {
    icon: IconWorld,
    name: "Web Search",
  };

  return (
    <div className={className}>
      <ToolkitCard
        clientToolkit={webSearchToolkit}
        toolInvocation={toolInvocation}
        argsDefined={true}
      >
        <ResultsList
          results={transformedResults}
          title={`Search Results (${results.length} found)`}
          emptyMessage="No search results found"
          linkText="Open"
        />
      </ToolkitCard>
    </div>
  );







































  
}

// Example usage component for different toolkit states
export function ToolkitExamples() {
  const sampleResults = [
    {
      title: "Latest AI News - TechCrunch",
      url: "https://techcrunch.com/ai-news",
      description: "Stay updated with the latest artificial intelligence news and developments",
      content: "Comprehensive coverage of AI industry trends...",
      score: 0.95,
    },
    {
      title: "OpenAI GPT-4 Updates",
      url: "https://openai.com/gpt-4",
      description: "Recent updates and improvements to GPT-4 language model",
      content: "OpenAI has announced several improvements...",
      score: 0.89,
    },
  ];

  return (
    <div className="space-y-6 p-4">
      {/* Loading State */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Loading State</h3>
        <EnhancedSearchResults
          results={[]}
          toolInvocation={{ state: "call" }}
        />
      </div>

      {/* Partial Call State */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Partial Call State</h3>
        <EnhancedSearchResults
          results={sampleResults.slice(0, 1)}
          toolInvocation={{ state: "partial-call" }}
        />
      </div>

      {/* Result State */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Complete Results</h3>
        <EnhancedSearchResults
          results={sampleResults}
          toolInvocation={{ state: "result" }}
        />
      </div>
    </div>
  );
}

// Alternative toolkit example with different icon
export function ImageGenerationToolkitExample() {
  const imageToolkit = {
    icon: IconSearch, // You can use any icon here
    name: "Image Generation",
  };

  return (
    <ToolkitCard
      clientToolkit={imageToolkit}
      toolInvocation={{ state: "call" }}
      argsDefined={false}
    >
      <div className="text-center py-4">
        <p className="text-muted-foreground">Generating image...</p>
      </div>
    </ToolkitCard>
  );
}
