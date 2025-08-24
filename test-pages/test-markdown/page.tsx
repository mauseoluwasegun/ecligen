"use client";

import { Markdown } from "@/components/ui/markdown";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const markdownWithMermaid = `# Mermaid Diagrams in Markdown

This demonstrates automatic rendering of Mermaid diagrams in markdown content.

## Simple Flowchart

\`\`\`mermaid
flowchart TD
    A[Start] --> B{Is it working?}
    B -- Yes --> C[Great! 🎉]
    B -- No --> D[Debug 🔧]
    D --> E[Fix Issues]
    E --> B
    C --> F[Success! ✅]
\`\`\`

## Sequence Diagram

\`\`\`mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Database
    
    User->>Frontend: Click button
    Frontend->>API: Send request
    API->>Database: Query data
    Database-->>API: Return results
    API-->>Frontend: Send response
    Frontend-->>User: Display data
\`\`\`

## Pie Chart

\`\`\`mermaid
pie title Technology Stack
    "React" : 35
    "Next.js" : 25
    "TypeScript" : 20
    "Tailwind" : 15
    "Other" : 5
\`\`\`

## Class Diagram

\`\`\`mermaid
classDiagram
    class Component {
        +props: Props
        +state: State
        +render()
        +componentDidMount()
    }
    
    class MermaidDiagram {
        +definition: string
        +theme: string
        +renderDiagram()
        +exportPNG()
    }
    
    Component <|-- MermaidDiagram
\`\`\`

## State Diagram

\`\`\`mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> Success : data loaded
    Loading --> Error : failed
    Success --> [*]
    Error --> Loading : retry
    Error --> [*] : give up
\`\`\`

The diagrams above are automatically rendered from mermaid code blocks! 

## Features

- ✅ **Automatic rendering** from markdown code blocks
- ✅ **Theme adaptation** - switches with dark/light mode
- ✅ **Interactive toolbar** - hover over diagrams to see export options
- ✅ **Error handling** - graceful fallback for invalid syntax
- ✅ **Multiple diagram types** - flowcharts, sequences, pie charts, and more
- ✅ **PNG export** - download high-quality images
- ✅ **Live editing** - open in Mermaid Live Editor

Try switching between light and dark mode to see the diagrams adapt!
`;

export default function TestMarkdownPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Mermaid in Markdown</h1>
        <p className="text-muted-foreground">
          Automatic rendering of Mermaid diagrams from markdown code blocks
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Markdown with Mermaid Diagrams</CardTitle>
          <CardDescription>
            The content below is rendered from markdown with embedded mermaid code blocks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Markdown>{markdownWithMermaid}</Markdown>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>
            The integration is seamless and automatic
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">1. Write Markdown</h4>
              <pre className="bg-muted p-3 rounded text-xs overflow-x-auto">
{`\`\`\`mermaid
flowchart TD
    A[Start] --> B[End]
\`\`\``}
              </pre>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">2. Automatic Rendering</h4>
              <p className="text-muted-foreground">
                The markdown component automatically detects mermaid code blocks and renders them as interactive diagrams.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">3. Interactive Features</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Hover over any diagram to see the toolbar</li>
                <li>Export diagrams as high-quality PNG images</li>
                <li>Open diagrams in Mermaid Live Editor for advanced editing</li>
                <li>Automatic theme adaptation for dark/light mode</li>
                <li>Error handling with helpful messages</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
