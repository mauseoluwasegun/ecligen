"use client";

import { useEffect, useRef, useState } from "react";

interface SimpleMermaidProps {
  definition: string;
  title?: string;
}

export function SimpleMermaid({ definition, title }: SimpleMermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Loading...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const renderMermaid = async () => {
      try {
        setStatus("Loading Mermaid library...");
        setError(null);
        
        // Import mermaid
        const mermaidModule = await import('mermaid');
        const mermaid = mermaidModule.default;
        
        setStatus("Initializing Mermaid...");
        
        // Initialize with minimal config
        mermaid.initialize({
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
        
        setStatus("Rendering diagram...");
        
        // Validate syntax
        const isValid = await mermaid.parse(definition);
        if (!isValid) {
          throw new Error('Invalid Mermaid syntax');
        }
        
        // Render
        const elementId = `simple-mermaid-${Date.now()}`;
        const { svg } = await mermaid.render(elementId, definition);
        
        // Insert into container with safety checks
        if (containerRef.current && containerRef.current.parentNode) {
          try {
            containerRef.current.innerHTML = svg;
            setStatus("✅ Rendered successfully!");
          } catch (error) {
            console.warn('Error setting innerHTML:', error);
            setError('Failed to render diagram - DOM manipulation error');
          }
        } else {
          setError('Container not available - component may have been unmounted');
        }
        
      } catch (err: any) {
        console.error('SimpleMermaid error:', err);
        setError(err.message || 'Unknown error');
        setStatus("❌ Error occurred");
      }
    };

    if (definition?.trim()) {
      renderMermaid();
    }
  }, [definition]);

  return (
    <div className="space-y-2">
      {title && <h3 className="text-lg font-semibold">{title}</h3>}
      
      <div className="text-sm text-muted-foreground">
        Status: {status}
      </div>
      
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
          Error: {error}
        </div>
      )}
      
      <div 
        ref={containerRef}
        className="border rounded-lg p-4 min-h-[200px] bg-background"
      >
        {!error && status !== "✅ Rendered successfully!" && (
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
