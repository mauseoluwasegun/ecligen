"use client";

import { SimpleMermaid } from "@/components/ui/simple-mermaid";

export default function TestSimplePage() {
  const simpleFlowchart = `flowchart TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Success]
    B -->|No| D[Error]
    C --> E[End]
    D --> E`;

  const sequenceDiagram = `sequenceDiagram
    participant A as Alice
    participant B as Bob
    A->>B: Hello Bob!
    B-->>A: Hello Alice!`;

  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold">Simple Mermaid Component Test</h1>
      
      <SimpleMermaid 
        definition={simpleFlowchart}
        title="Simple Flowchart"
      />
      
      <SimpleMermaid 
        definition={sequenceDiagram}
        title="Sequence Diagram"
      />
      
      <SimpleMermaid 
        definition="invalid syntax here"
        title="Error Test"
      />
    </div>
  );
}
