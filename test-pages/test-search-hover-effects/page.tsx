"use client";

import { SearchResults } from "@/components/search-results";
import { EnhancedSearchResults } from "@/components/enhanced-search-results";

const mockSearchResults = [
  {
    title: "The Future Is Here: AI's Most Shocking Developments on July 20...",
    url: "https://techcrunch.com/ai-developments",
    description: "Comprehensive coverage of the latest artificial intelligence breakthroughs and their implications for the future.",
    content: "This is a detailed article about AI developments. You can visit [OpenAI](https://openai.com) for more information or check out [Google AI](https://ai.google) for research papers.",
    score: 0.95,
    publishedDate: "2025-07-20",
    author: "Marcin Frackiewicz",
    favicon: "https://techcrunch.com/favicon.ico",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop"
  },
  {
    title: "AI News | Latest AI News, Analysis & Events",
    url: "https://ainews.com/latest",
    description: "Stay updated with the latest artificial intelligence news, analysis, and industry events.",
    content: "Breaking news in AI: [DeepMind](https://deepmind.com) announces new breakthrough. Contact us at [news@ainews.com](mailto:news@ainews.com) for tips.",
    score: 0.89,
    publishedDate: "2025-07-17",
    author: "AI News Team",
    favicon: "https://ainews.com/favicon.ico",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=300&fit=crop"
  },
  {
    title: "The latest AI news we announced in June - Google Blog",
    url: "https://blog.google/technology/ai/",
    description: "Google's official blog covering the latest AI announcements and technological developments.",
    content: "Google AI updates include improvements to [Gemini](https://gemini.google.com) and new features for [Google Search](https://google.com/search).",
    score: 0.87,
    publishedDate: "2025-07-02",
    author: "Keyword Team",
    favicon: "https://blog.google/favicon.ico",
    image: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=400&h=300&fit=crop"
  }
];

export default function TestSearchHoverEffects() {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-3xl font-bold">🎯 Search Hover Effects Test</h1>
        <p className="text-muted-foreground">
          Testing precise hover highlighting effects on search result components
        </p>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Search Results Component</h2>
          <div className="border rounded-lg p-4 bg-background">
            <SearchResults results={mockSearchResults} />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Enhanced Search Results (Toolkit)</h2>
          <div className="border rounded-lg p-4 bg-background">
            <EnhancedSearchResults results={mockSearchResults} />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Hover Effect Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 bg-green-50 dark:bg-green-950/20">
              <h3 className="font-semibold text-green-700 dark:text-green-300 mb-2">✅ Should Have Hover Effects</h3>
              <ul className="text-sm space-y-1 text-green-600 dark:text-green-400">
                <li>• Search result titles (h3 elements)</li>
                <li>• "Open Source" / "Open" buttons</li>
                <li>• Links within content (markdown links)</li>
                <li>• Email links in content</li>
              </ul>
            </div>
            
            <div className="border rounded-lg p-4 bg-red-50 dark:bg-red-950/20">
              <h3 className="font-semibold text-red-700 dark:text-red-300 mb-2">❌ Should NOT Have Hover Effects</h3>
              <ul className="text-sm space-y-1 text-red-600 dark:text-red-400">
                <li>• Result containers/backgrounds</li>
                <li>• Image containers</li>
                <li>• Metadata (dates, authors, URLs)</li>
                <li>• Description text</li>
                <li>• Favicon icons</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Expected Hover Behaviors</h2>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Title Hover</h3>
              <p className="text-sm text-muted-foreground mb-2">When hovering over search result titles:</p>
              <ul className="text-sm space-y-1">
                <li>• Text color changes to <span className="text-primary font-medium">theme primary blue</span></li>
                <li>• Cursor changes to pointer</li>
                <li>• Smooth 200ms transition</li>
                <li>• No background color changes</li>
              </ul>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Button Hover</h3>
              <p className="text-sm text-muted-foreground mb-2">When hovering over "Open" buttons:</p>
              <ul className="text-sm space-y-1">
                <li>• Text color changes to <span className="text-primary/80 font-medium">primary/80</span></li>
                <li>• Background changes to <span className="bg-primary/10 px-1 rounded">primary/10</span></li>
                <li>• Smooth 200ms transition</li>
                <li>• Cursor shows pointer</li>
              </ul>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Content Links</h3>
              <p className="text-sm text-muted-foreground mb-2">Links within result content:</p>
              <ul className="text-sm space-y-1">
                <li>• External links: <span className="text-blue-600 underline">Blue color with arrow ↗</span></li>
                <li>• Email links: <span className="text-green-600 underline">Green color</span></li>
                <li>• Hover background effects</li>
                <li>• Open in new tab (external links)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
