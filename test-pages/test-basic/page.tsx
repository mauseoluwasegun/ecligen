"use client";

import { MermaidSimple } from "@/components/ui/mermaid-simple";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TestBasicPage() {
  // Very simple, guaranteed-to-work diagrams
  const basicFlowchart = `flowchart TD
    A[Start] --> B[End]`;

  const basicSequence = `sequenceDiagram
    Alice->>Bob: Hello
    Bob-->>Alice: Hi`;

  const basicPie = `pie title Pets
    "Dogs" : 386
    "Cats" : 85`;

  // Test diagram with proper edge syntax
  const testFlowchart = `flowchart TD
    A[Start] --> B{Decision}
    B -->|"Yes"| C[Success]
    B -->|"No"| D[Error]`;

  // Alternative syntax test with consistent formatting
  const altFlowchart = `flowchart TD
    A[Start] --> B{Decision}
    B -->|"Yes"| C[Success]
    B -->|"No"| D[Error]`;

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">Basic Mermaid Test</h1>
        <p className="text-muted-foreground">
          Testing with very simple diagrams to isolate parsing issues
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Basic Flowchart</CardTitle>
            <CardDescription>Simplest possible flowchart</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={basicFlowchart}
              title="Simple Flow"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Basic Sequence</CardTitle>
            <CardDescription>Simplest sequence diagram</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={basicSequence}
              title="Simple Sequence"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Basic Pie Chart</CardTitle>
            <CardDescription>Simplest pie chart</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple
              definition={basicPie}
              title="Simple Pie"
              showToolbar={true}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Test Flowchart (Arrow Labels)</CardTitle>
            <CardDescription>Testing arrow label syntax</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple
              definition={testFlowchart}
              title="Arrow Labels Test"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alternative Syntax</CardTitle>
            <CardDescription>Testing alternative arrow syntax</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple
              definition={altFlowchart}
              title="Alternative Syntax"
              showToolbar={true}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Debug Information</CardTitle>
          <CardDescription>Check browser console for detailed error messages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm space-y-2">
            <p><strong>If you see parse errors:</strong></p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Check the browser console for specific error details</li>
              <li>Look for the diagram title and definition that's causing issues</li>
              <li>Verify the Mermaid syntax is correct</li>
              <li>Try refreshing the page</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
