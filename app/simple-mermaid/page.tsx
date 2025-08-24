"use client";

import { useEffect, useRef, useState } from "react";

export default function SimpleMermaidPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    const renderMermaid = async () => {
      try {
        setStatus("Loading Mermaid library...");
        
        // Import mermaid
        const mermaid = await import('mermaid');
        setStatus("Mermaid loaded, initializing...");
        
        // Initialize with basic config
        mermaid.default.initialize({
          startOnLoad: false,
          theme: 'default'
        });
        
        setStatus("Rendering diagram...");
        
        // Simple diagram
        const diagram = `graph TD
    A[Hello] --> B[World]
    B --> C[Mermaid]`;
        
        // Render
        const { svg } = await mermaid.default.render('simple-diagram', diagram);
        
        // Insert into container
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
          setStatus("✅ Diagram rendered successfully!");
        }
        
      } catch (error) {
        console.error('Mermaid error:', error);
        setStatus(`❌ Error: ${error}`);
      }
    };

    renderMermaid();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Simple Mermaid Test</h1>
      
      <div className="mb-4 p-4 bg-gray-100 rounded">
        <strong>Status:</strong> {status}
      </div>
      
      <div 
        ref={containerRef}
        className="border-2 border-dashed border-gray-300 p-4 min-h-[200px] bg-white"
      >
        Waiting for diagram...
      </div>
    </div>
  );
}
