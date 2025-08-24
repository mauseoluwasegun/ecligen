import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconExternalLink, IconCalendar, IconUser, IconStar } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Markdown } from "@/components/ui/markdown";
import { cleanSearchResult } from "@/lib/content-cleaner";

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

interface SearchResultsProps {
  results: SearchResult[];
  searchType?: "exa";
  className?: string;
}

export function SearchResults({ results, searchType = "exa", className }: SearchResultsProps) {
  if (!results || results.length === 0) {
    return null;
  }

  return (
    <div className={cn("space-y-4 my-4", className)}>
      <div className="flex items-center gap-2 mb-3">
        <Badge variant="secondary" className="text-xs">
          Web Search
        </Badge>
        <span className="text-sm text-muted-foreground">
          {results.length} result{results.length !== 1 ? 's' : ''} found
        </span>
      </div>
      
      <div className="space-y-2">
        {results.map((result, index) => {
          const cleanedResult = cleanSearchResult(result);
          return (
            <Dialog key={index}>
            <DialogTrigger asChild>
              <HStack className="group w-full items-center border border-gray-200 rounded-lg p-3">
                <div className="mt-1 size-4 shrink-0 overflow-hidden rounded-sm">
                  {result.favicon ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={result.favicon} alt="Favicon" className="size-full" />
                  ) : (
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 size-full rounded-sm flex items-center justify-center border border-blue-300">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                  )}
                </div>
                <VStack className="flex w-full items-start gap-1">
                  <h3 className="line-clamp-2 font-medium text-sm cursor-pointer hover:text-primary transition-colors duration-200">
                    {cleanedResult.title}
                  </h3>
                  <p className="text-muted-foreground text-xs line-clamp-2">
                    {cleanedResult.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="truncate max-w-[200px]">
                      {new URL(cleanedResult.url).hostname}
                    </span>
                    {cleanedResult.publishedDate && (
                      <div className="flex items-center gap-1">
                        <IconCalendar className="size-3" />
                        <span>{new Date(cleanedResult.publishedDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    {cleanedResult.author && (
                      <div className="flex items-center gap-1">
                        <IconUser className="size-3" />
                        <span className="truncate max-w-[100px]">{cleanedResult.author}</span>
                      </div>
                    )}
                    {result.score && (
                      <div className="flex items-center gap-1">
                        <IconStar className="size-3" />
                        <span>{(result.score * 100).toFixed(0)}%</span>
                      </div>
                    )}
                  </div>
                </VStack>
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                  {cleanedResult.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cleanedResult.image}
                      alt={`Image for ${cleanedResult.title}`}
                      className="h-full w-full object-cover rounded-lg transition-opacity duration-200"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `
                            <div class="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center border border-blue-300">
                              <div class="w-4 h-4 bg-blue-500 rounded-full"></div>
                            </div>
                          `;
                        }
                      }}
                    />
                  ) : (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center border border-blue-300">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    </div>
                  )}
                </div>
              </HStack>
            </DialogTrigger>
            <DialogContent className="max-h-[80vh] max-w-3xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-left">{cleanedResult.title}</DialogTitle>
                <DialogDescription className="text-left">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="truncate max-w-[300px]">
                      {new URL(cleanedResult.url).hostname}
                    </span>
                    {cleanedResult.publishedDate && (
                      <div className="flex items-center gap-1">
                        <IconCalendar className="size-4" />
                        <span>{new Date(cleanedResult.publishedDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    {cleanedResult.author && (
                      <div className="flex items-center gap-1">
                        <IconUser className="size-4" />
                        <span>{cleanedResult.author}</span>
                      </div>
                    )}
                    {cleanedResult.score && (
                      <div className="flex items-center gap-1">
                        <IconStar className="size-4" />
                        <span>{(cleanedResult.score * 100).toFixed(0)}% match</span>
                      </div>
                    )}
                  </div>
                </DialogDescription>
              </DialogHeader>
              <div className="w-full overflow-hidden">
                <Markdown>{cleanedResult.content || cleanedResult.description || "No content available"}</Markdown>

                {cleanedResult.highlights && cleanedResult.highlights.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium mb-2">Key highlights:</h4>
                    <div className="space-y-2">
                      {result.highlights.map((highlight, highlightIndex) => (
                        <div key={highlightIndex} className="text-sm bg-yellow-50 dark:bg-yellow-900/20 px-3 py-2 rounded border-l-2 border-yellow-400">
                          <span dangerouslySetInnerHTML={{ __html: highlight }} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Link
                  href={cleanedResult.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 hover:bg-primary/10 rounded-md px-3 py-2 transition-colors duration-200 text-sm font-medium cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(cleanedResult.url, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <IconExternalLink className="size-4" />
                  Open Source
                </Link>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );
        })}
      </div>
    </div>
  );
}

// Helper function to extract search results from tool invocation
export function extractSearchResults(toolInvocation: any): SearchResult[] | null {
  if (
    toolInvocation?.toolName === "webSearch" &&
    toolInvocation?.state === "result" &&
    toolInvocation?.result
  ) {
    // Handle new format where results are wrapped in a results property
    if (toolInvocation.result.results && Array.isArray(toolInvocation.result.results)) {
      return toolInvocation.result.results.map((result: any) => ({
        ...result,
        description: result.content?.slice(0, 200) || "",
        highlights: result.highlights || [],
      }));
    }
    // Handle legacy format for backward compatibility
    if (Array.isArray(toolInvocation.result)) {
      return toolInvocation.result;
    }
  }
  return null;
}
