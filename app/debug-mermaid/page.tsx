"use client";

import { useEffect, useState } from "react";

export default function DebugMermaidPage() {
  const [mermaidLoaded, setMermaidLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [svgContent, setSvgContent] = useState<string>("");

  useEffect(() => {
    const loadAndRenderMermaid = async () => {
      try {
        console.log("Starting to load Mermaid...");
        
        // Try to load mermaid
        const mermaid = await import('mermaid');
        console.log("Mermaid loaded successfully:", mermaid);
        
        setMermaidLoaded(true);
        
        // Initialize mermaid
        mermaid.default.initialize({
          startOnLoad: false,
          theme: 'default',
          themeVariables: {
            primaryColor: '#3b82f6',
            primaryTextColor: '#1f2937',
            primaryBorderColor: '#2563eb',
            lineColor: '#6b7280',
          },
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          fontSize: 14,
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
          },
        });
        
        console.log("Mermaid initialized");
        
        // Simple diagram definition
        const definition = `flowchart TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Success]
    B -->|No| D[Error]
    C --> E[End]
    D --> E`;
        
        console.log("Attempting to render diagram:", definition);
        
        // Validate syntax
        const isValid = await mermaid.default.parse(definition);
        console.log("Syntax validation result:", isValid);
        
        if (!isValid) {
          throw new Error('Invalid Mermaid syntax');
        }
        
        // Render the diagram
        const elementId = `mermaid-debug-${Date.now()}`;
        const { svg } = await mermaid.default.render(elementId, definition);
        
        console.log("Diagram rendered successfully, SVG length:", svg.length);
        setSvgContent(svg);
        
      } catch (err: any) {
        console.error("Error loading/rendering Mermaid:", err);
        setError(err.message || 'Unknown error');
      }
    };

    loadAndRenderMermaid();
  }, []);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Mermaid Debug Page</h1>
      
      <div className="space-y-4">
        <div className="p-4 border rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Debug Information</h2>
          <div className="space-y-2 text-sm">
            <div>Mermaid Loaded: <span className={mermaidLoaded ? "text-green-600" : "text-red-600"}>{mermaidLoaded ? "✓ Yes" : "✗ No"}</span></div>
            <div>Error: <span className={error ? "text-red-600" : "text-green-600"}>{error || "None"}</span></div>
            <div>SVG Content Length: <span className="text-blue-600">{svgContent.length} characters</span></div>
          </div>
        </div>

        {error && (
          <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
            <h3 className="font-semibold text-red-800">Error Details:</h3>
            <p className="text-red-700 mt-1">{error}</p>
          </div>
        )}

        <div className="p-4 border rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Rendered Diagram</h2>
          {svgContent ? (
            <div 
              className="border rounded p-4 bg-white"
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />
          ) : (
            <div className="border border-dashed rounded p-8 text-center text-gray-500">
              {mermaidLoaded ? "Rendering diagram..." : "Loading Mermaid library..."}
            </div>
          )}
        </div>

        {svgContent && (
          <div className="p-4 border rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Raw SVG Output (first 500 chars)</h2>
            <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">
              {svgContent.substring(0, 500)}...
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
