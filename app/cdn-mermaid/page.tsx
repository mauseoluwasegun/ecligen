"use client";

import { useEffect, useRef, useState } from "react";

export default function CDNMermaidPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    const loadMermaidFromCDN = () => {
      setStatus("Loading Mermaid from CDN...");
      
      // Create script element
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js';
      script.onload = () => {
        setStatus("Mermaid loaded from CDN, initializing...");
        
        // Initialize mermaid
        (window as any).mermaid.initialize({
          startOnLoad: false,
          theme: 'default',
          themeVariables: {
            primaryColor: '#3b82f6',
            primaryTextColor: '#1f2937',
          }
        });
        
        setStatus("Rendering diagram...");
        
        // Render diagram
        const diagram = `graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> E[Fix Issues]
    E --> B
    C --> F[Success!]`;
        
        try {
          (window as any).mermaid.render('cdn-diagram', diagram).then((result: any) => {
            if (containerRef.current) {
              containerRef.current.innerHTML = result.svg;
              setStatus("✅ CDN Diagram rendered successfully!");
            }
          }).catch((error: any) => {
            console.error('CDN Mermaid render error:', error);
            setStatus(`❌ CDN Render Error: ${error.message}`);
          });
        } catch (error: any) {
          console.error('CDN Mermaid error:', error);
          setStatus(`❌ CDN Error: ${error.message}`);
        }
      };
      
      script.onerror = () => {
        setStatus("❌ Failed to load Mermaid from CDN");
      };
      
      document.head.appendChild(script);
    };

    loadMermaidFromCDN();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">CDN Mermaid Test</h1>
      
      <div className="mb-4 p-4 bg-blue-100 rounded">
        <strong>Status:</strong> {status}
      </div>
      
      <div 
        ref={containerRef}
        className="border-2 border-dashed border-blue-300 p-4 min-h-[200px] bg-white rounded"
      >
        Waiting for CDN diagram...
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p>This test loads Mermaid from CDN to verify if the issue is with the npm package or the rendering logic.</p>
      </div>
    </div>
  );
}
