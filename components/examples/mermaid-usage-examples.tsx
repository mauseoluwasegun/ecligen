"use client";

import { MermaidDiagram } from "@/components/ui/mermaid-diagram";
import { Markdown } from "@/components/ui/markdown";

// Example 1: Simple standalone usage
export function SimpleMermaidExample() {
  const simpleFlowchart = `flowchart TD
    A[Start] --> B{Decision}
    B -->|"Yes"| C[Success]
    B -->|"No"| D[Error]
    C --> E[End]
    D --> E`;

  return (
    <MermaidDiagram
      definition={simpleFlowchart}
      title="Simple Decision Flow"
      showToolbar={true}
    />
  );
}

// Example 2: Complex diagram with custom styling
export function ComplexMermaidExample() {
  const complexDiagram = `flowchart TB
    subgraph "Frontend"
        A[React App] --> B[Component State]
        B --> C[User Interaction]
    end
    
    subgraph "Backend"
        D[API Server] --> E[Business Logic]
        E --> F[Database]
    end
    
    C --> D
    F --> G[Response]
    G --> A
    
    style A fill:#e1f5fe
    style D fill:#f3e5f5
    style F fill:#e8f5e8`;

  return (
    <MermaidDiagram
      definition={complexDiagram}
      title="Application Architecture"
      showToolbar={true}
      debounceDelay={500}
      className="border-2 border-dashed border-blue-200"
    />
  );
}

// Example 3: Automatic markdown integration
export function MarkdownMermaidExample() {
  const markdownContent = `# Project Workflow

Here's our development process:

\`\`\`mermaid
gitgraph
    commit id: "Initial commit"
    commit id: "Add basic features"
    branch develop
    checkout develop
    commit id: "Dev work 1"
    commit id: "Dev work 2"
    checkout main
    merge develop
    commit id: "Release v1.0"
    branch feature
    checkout feature
    commit id: "New feature"
    checkout main
    merge feature
    commit id: "Release v1.1"
\`\`\`

## Database Schema

\`\`\`mermaid
erDiagram
    USER {
        string id PK
        string name
        string email UK
    }
    
    POST {
        string id PK
        string title
        string content
        string user_id FK
    }
    
    USER ||--o{ POST : creates
\`\`\`

The diagrams above are automatically rendered from mermaid code blocks!`;

  return <Markdown>{markdownContent}</Markdown>;
}

// Example 4: Error handling demonstration
export function ErrorHandlingExample() {
  const invalidDiagram = "invalid mermaid syntax here";

  return (
    <MermaidDiagram
      definition={invalidDiagram}
      title="Error Handling Demo"
      showToolbar={true}
    />
  );
}

// Example 5: Different diagram types
export function DiagramTypesExample() {
  const sequenceDiagram = `sequenceDiagram
    participant A as Alice
    participant B as Bob
    A->>B: Hello Bob, how are you?
    B-->>A: Great!`;

  const pieChart = `pie title Pet Preferences
    "Dogs" : 386
    "Cats" : 85
    "Birds" : 15`;

  const stateDiagram = `stateDiagram-v2
    [*] --> Still
    Still --> [*]
    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]`;

  return (
    <div className="space-y-6">
      <MermaidDiagram
        definition={sequenceDiagram}
        title="Sequence Diagram"
        showToolbar={true}
      />
      
      <MermaidDiagram
        definition={pieChart}
        title="Pie Chart"
        showToolbar={true}
      />
      
      <MermaidDiagram
        definition={stateDiagram}
        title="State Diagram"
        showToolbar={true}
      />
    </div>
  );
}

// Example 6: Custom theme example
export function CustomThemeExample() {
  const diagram = `flowchart LR
    A[Custom Theme] --> B[Primary Color]
    A --> C[Secondary Color]
    A --> D[Background]`;

  const customTheme = {
    primaryColor: '#ff6b6b',
    primaryTextColor: '#ffffff',
    primaryBorderColor: '#ff5252',
    lineColor: '#4ecdc4',
    secondaryColor: '#45b7d1',
    tertiaryColor: '#96ceb4',
  };

  return (
    <MermaidDiagram
      definition={diagram}
      title="Custom Theme Colors"
      showToolbar={true}
      customTheme={customTheme}
    />
  );
}

// Usage instructions as a component
export function UsageInstructions() {
  return (
    <div className="space-y-4 p-6 bg-muted/50 rounded-lg">
      <h3 className="text-lg font-semibold">How to Use MermaidDiagram Component</h3>
      
      <div className="space-y-3 text-sm">
        <div>
          <h4 className="font-medium">1. Basic Usage:</h4>
          <pre className="bg-background p-2 rounded mt-1 text-xs overflow-x-auto">
{`<MermaidDiagram
  definition="flowchart TD\n    A[Start] --> B[End]"
  title="My Diagram"
/>`}
          </pre>
        </div>

        <div>
          <h4 className="font-medium">2. With All Options:</h4>
          <pre className="bg-background p-2 rounded mt-1 text-xs overflow-x-auto">
{`<MermaidDiagram
  definition={diagramDefinition}
  title="Complex Diagram"
  showToolbar={true}
  debounceDelay={300}
  customTheme={customColors}
  className="my-custom-class"
/>`}
          </pre>
        </div>

        <div>
          <h4 className="font-medium">3. In Markdown (Automatic):</h4>
          <pre className="bg-background p-2 rounded mt-1 text-xs overflow-x-auto">
{`\`\`\`mermaid
flowchart TD
    A[Start] --> B[End]
\`\`\``}
          </pre>
        </div>

        <div>
          <h4 className="font-medium">4. Features:</h4>
          <ul className="list-disc list-inside space-y-1 text-xs ml-2">
            <li>Interactive toolbar (hover to see)</li>
            <li>PNG export functionality</li>
            <li>Live editor integration</li>
            <li>Automatic theme adaptation</li>
            <li>Error handling with retry</li>
            <li>Loading states with debouncing</li>
            <li>Support for all Mermaid diagram types</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
