"use client";

import { MermaidSimple } from "@/components/ui/mermaid-simple";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TestWorkingPage() {
  const simpleFlowchart = `flowchart TD
    A[Start] --> B{Decision}
    B -- Yes --> C[Success]
    B -- No --> D[Error]
    C --> E[End]
    D --> E`;

  const sequenceDiagram = `sequenceDiagram
    participant A as Alice
    participant B as Bob
    A->>B: Hello Bob!
    B-->>A: Hello Alice!
    A->>B: How are you?
    B-->>A: I'm good, thanks!`;

  const pieChart = `pie title Favorite Languages
    "JavaScript" : 42
    "Python" : 30
    "TypeScript" : 20
    "Go" : 8`;

  const classDiagram = `classDiagram
    class User {
        +String name
        +String email
        +login()
        +logout()
    }
    
    class Post {
        +String title
        +String content
        +publish()
    }
    
    User ||--o{ Post : creates`;

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Working Mermaid Component</h1>
        <p className="text-muted-foreground">
          Simplified version that should work reliably with Next.js
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Simple Flowchart</CardTitle>
            <CardDescription>Basic decision flow diagram</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={simpleFlowchart}
              title="Decision Flow"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sequence Diagram</CardTitle>
            <CardDescription>Communication between participants</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={sequenceDiagram}
              title="Conversation"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pie Chart</CardTitle>
            <CardDescription>Data visualization</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={pieChart}
              title="Language Preferences"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Class Diagram</CardTitle>
            <CardDescription>Object relationships</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={classDiagram}
              title="User-Post Relationship"
              showToolbar={true}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Error Handling Test</CardTitle>
          <CardDescription>How invalid syntax is handled</CardDescription>
        </CardHeader>
        <CardContent>
          <MermaidSimple 
            definition="invalid mermaid syntax here"
            title="Error Demo"
            showToolbar={true}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Features</CardTitle>
          <CardDescription>What this component provides</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2 text-green-600">✅ Working Features</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Interactive rendering with multiple diagram types</li>
                <li>• Automatic dark/light mode adaptation</li>
                <li>• PNG export functionality</li>
                <li>• Live editor integration</li>
                <li>• Error handling with retry</li>
                <li>• SSR-safe mounting</li>
                <li>• Hover toolbar with actions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-blue-600">🎯 Diagram Types Supported</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Flowcharts and decision trees</li>
                <li>• Sequence diagrams</li>
                <li>• Pie charts and data visualization</li>
                <li>• Class diagrams</li>
                <li>• State diagrams</li>
                <li>• ER diagrams</li>
                <li>• Gantt charts</li>
                <li>• And many more!</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
