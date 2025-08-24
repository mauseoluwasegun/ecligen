'use client';

import { useState } from 'react';
import { MermaidFast } from '@/components/ui/mermaid-fast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TestErrorHandlingPage() {
  const [currentDiagram, setCurrentDiagram] = useState(0);

  const diagrams = [
    {
      title: 'Valid Diagram',
      definition: `flowchart TD
        A[Start] --> B[Process]
        B --> C[End]`
    },
    {
      title: 'Invalid Syntax (Parse Error)',
      definition: `flowchart TD
        A[Start] --> B[Process
        B --> C[End]` // Missing closing bracket
    },
    {
      title: 'Complex Valid Diagram',
      definition: `graph TD
        A[Christmas] -->|Get money| B(Go shopping)
        B --> C{Let me think}
        C -->|One| D[Laptop]
        C -->|Two| E[iPhone]
        C -->|Three| F[fa:fa-car Car]`
    },
    {
      title: 'Another Invalid Diagram',
      definition: `sequenceDiagram
        participant A
        participant B
        A->>B: Hello
        B-->>A: Hi
        invalid syntax here` // Invalid syntax
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mermaid Error Handling Test</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            This page tests the new silent error handling. Users will only see loading states and final diagrams.
            All errors are hidden from the UI and logged to console for debugging.
          </p>
          
          <div className="flex gap-2 mb-4">
            {diagrams.map((_, index) => (
              <Button
                key={index}
                variant={currentDiagram === index ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentDiagram(index)}
              >
                Test {index + 1}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{diagrams[currentDiagram].title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg p-4">
            <MermaidFast
              key={currentDiagram} // Force re-render when switching
              definition={diagrams[currentDiagram].definition}
              title={diagrams[currentDiagram].title}
              showToolbar={true}
              className="w-full"
            />
          </div>
          
          <details className="mt-4">
            <summary className="cursor-pointer text-sm font-medium">View Definition</summary>
            <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-x-auto">
              {diagrams[currentDiagram].definition}
            </pre>
          </details>
        </CardContent>
      </Card>
    </div>
  );
}
