"use client";

import { MermaidSimple } from "@/components/ui/mermaid-simple";
import { Markdown } from "@/components/ui/markdown";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Comprehensive example diagrams showcasing different types
const exampleDiagrams = {
  complexFlowchart: `flowchart TB
    subgraph "User Interface"
        A["User Input"] --> B{"Validate Input"}
        B -->|"Valid"| C["Process Request"]
        B -->|"Invalid"| D["Show Error"]
    end

    subgraph "Business Logic"
        C --> E[Authentication]
        E --> F{"User Authorized?"}
        F -->|"Yes"| G["Execute Operation"]
        F -->|"No"| H["Access Denied"]
    end
    
    subgraph "Data Layer"
        G --> I[(Database)]
        I --> J[Query Results]
        J --> K[Format Response]
    end
    
    subgraph "External Services"
        L[Email Service]
        M[File Storage]
        N[Analytics]
    end
    
    K --> O[Return Success]
    G --> L
    G --> M
    G --> N
    D --> P[End]
    H --> P
    O --> P
    
    style A fill:#e1f5fe
    style G fill:#e8f5e8
    style I fill:#f3e5f5
    style L fill:#fff3e0
    style M fill:#fff3e0
    style N fill:#fff3e0`,

  sequenceDiagram: `sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as API Gateway
    participant S as Service
    participant D as Database
    participant C as Cache
    
    U->>F: Click Action
    F->>A: HTTP Request
    A->>A: Validate Token
    A->>S: Forward Request
    
    alt Cache Hit
        S->>C: Check Cache
        C-->>S: Return Cached Data
    else Cache Miss
        S->>D: Query Database
        D-->>S: Return Data
        S->>C: Update Cache
    end
    
    S-->>A: Response Data
    A-->>F: JSON Response
    F-->>U: Update UI
    
    Note over U,F: User sees result
    Note over A,S: Request processed
    Note over S,D: Data retrieved`,

  ganttChart: `gantt
    title Software Development Project
    dateFormat YYYY-MM-DD
    section Planning
    Requirements Analysis    :done, req, 2024-01-01, 2024-01-15
    System Design          :done, design, after req, 10d
    Architecture Review    :done, arch, after design, 5d
    
    section Development
    Frontend Development   :active, frontend, 2024-02-01, 30d
    Backend Development    :backend, 2024-02-15, 25d
    Database Setup         :db, 2024-02-10, 10d
    API Integration        :api, after backend, 15d
    
    section Testing
    Unit Testing          :testing, after frontend, 10d
    Integration Testing   :int-test, after api, 15d
    User Acceptance       :uat, after int-test, 10d
    
    section Deployment
    Production Setup      :prod, after uat, 5d
    Go Live              :milestone, golive, after prod, 0d`,

  classDiagram: `classDiagram
    class User {
        +String id
        +String username
        +String email
        +Date createdAt
        +login(credentials)
        +logout()
        +updateProfile(data)
        +validateEmail()
    }
    
    class Post {
        +String id
        +String title
        +String content
        +String authorId
        +Date publishedAt
        +Boolean isPublished
        +publish()
        +unpublish()
        +updateContent(content)
        +addTag(tag)
    }
    
    class Comment {
        +String id
        +String content
        +String authorId
        +String postId
        +Date createdAt
        +Boolean isApproved
        +approve()
        +reject()
        +edit(content)
    }
    
    class Tag {
        +String id
        +String name
        +String color
        +Integer count
        +updateCount()
    }
    
    User ||--o{ Post : creates
    User ||--o{ Comment : writes
    Post ||--o{ Comment : has
    Post }o--o{ Tag : tagged_with
    
    class PostService {
        +createPost(data)
        +updatePost(id, data)
        +deletePost(id)
        +getPostsByUser(userId)
        +searchPosts(query)
    }
    
    class CommentService {
        +addComment(postId, data)
        +moderateComment(id, action)
        +getCommentsByPost(postId)
    }
    
    PostService --> Post
    CommentService --> Comment`,

  stateDiagram: `stateDiagram-v2
    [*] --> Idle
    
    Idle --> Loading : start_request
    Loading --> Processing : data_received
    Loading --> Error : request_failed
    
    Processing --> Validating : validate_data
    Processing --> Error : processing_failed
    
    Validating --> Success : validation_passed
    Validating --> Error : validation_failed
    
    Success --> Idle : reset
    Error --> Idle : reset
    Error --> Loading : retry
    
    state Loading {
        [*] --> FetchingData
        FetchingData --> ParsingResponse
        ParsingResponse --> [*]
    }
    
    state Processing {
        [*] --> DataTransformation
        DataTransformation --> BusinessLogic
        BusinessLogic --> [*]
    }
    
    state Error {
        [*] --> LogError
        LogError --> NotifyUser
        NotifyUser --> [*]
    }`,

  erDiagram: `erDiagram
    USER {
        string id PK
        string username UK
        string email UK
        string password_hash
        datetime created_at
        datetime updated_at
        boolean is_active
    }
    
    POST {
        string id PK
        string title
        text content
        string author_id FK
        datetime published_at
        boolean is_published
        integer view_count
        datetime created_at
        datetime updated_at
    }
    
    COMMENT {
        string id PK
        text content
        string author_id FK
        string post_id FK
        boolean is_approved
        datetime created_at
        datetime updated_at
    }
    
    TAG {
        string id PK
        string name UK
        string color
        string description
        integer usage_count
    }
    
    POST_TAG {
        string post_id FK
        string tag_id FK
        datetime created_at
    }
    
    USER ||--o{ POST : "creates"
    USER ||--o{ COMMENT : "writes"
    POST ||--o{ COMMENT : "has"
    POST ||--o{ POST_TAG : "tagged"
    TAG ||--o{ POST_TAG : "used_in"`
};

const markdownWithMermaid = `# Mermaid Diagrams in Markdown

This demonstrates automatic rendering of Mermaid diagrams in markdown content.

## Simple Flowchart

\`\`\`mermaid
flowchart LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Action 1]
    B -->|No| D[Action 2]
    C --> E[End]
    D --> E
\`\`\`

## Pie Chart

\`\`\`mermaid
pie title Programming Languages Usage
    "JavaScript" : 35
    "Python" : 25
    "TypeScript" : 20
    "Go" : 12
    "Rust" : 8
\`\`\`

The diagrams above are automatically rendered from mermaid code blocks!
`;

export default function MermaidTestPage() {
  const [selectedExample, setSelectedExample] = useState<keyof typeof exampleDiagrams>("complexFlowchart");
  const [customDefinition, setCustomDefinition] = useState("");
  const [useCustom, setUseCustom] = useState(false);

  const currentDefinition = useCustom ? customDefinition : exampleDiagrams[selectedExample];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Mermaid Diagram Component</h1>
        <p className="text-muted-foreground">
          Interactive rendering with theme adaptation, PNG export, live editing, error handling, and loading states
        </p>
      </div>

      <Tabs defaultValue="examples" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="examples">Interactive Examples</TabsTrigger>
          <TabsTrigger value="markdown">Markdown Integration</TabsTrigger>
          <TabsTrigger value="custom">Custom Diagram</TabsTrigger>
        </TabsList>

        <TabsContent value="examples" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Example Diagrams</CardTitle>
              <CardDescription>
                Select different diagram types to see the component in action. Hover over diagrams to see the interactive toolbar.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {Object.keys(exampleDiagrams).map((key) => (
                  <Button
                    key={key}
                    variant={selectedExample === key ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedExample(key as keyof typeof exampleDiagrams)}
                    className="text-xs"
                  >
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </Button>
                ))}
              </div>

              <MermaidSimple
                definition={exampleDiagrams[selectedExample]}
                title={selectedExample.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                showToolbar={true}
                className="w-full"
              />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Features Demonstrated</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span><strong>Interactive Rendering:</strong> Complex flowcharts with multiple node types</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span><strong>Theme Adaptation:</strong> Automatic dark/light mode styling</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span><strong>PNG Export:</strong> High-quality downloadable diagrams</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span><strong>Live Editing:</strong> Integration with Mermaid Live Editor</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    <span><strong>Error Handling:</strong> Graceful fallback for invalid syntax</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    <span><strong>Loading States:</strong> Smooth rendering with debounced updates</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Error Handling Demo</CardTitle>
                <CardDescription>See how invalid syntax is handled gracefully</CardDescription>
              </CardHeader>
              <CardContent>
                <MermaidSimple
                  definition="invalid mermaid syntax here"
                  title="Error Demo"
                  showToolbar={true}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="markdown" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Automatic Markdown Integration</CardTitle>
              <CardDescription>
                Mermaid diagrams are automatically rendered when using mermaid code blocks in markdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Markdown>{markdownWithMermaid}</Markdown>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Custom Diagram Editor</CardTitle>
                <CardDescription>
                  Create your own Mermaid diagram and see it rendered in real-time
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Enter your Mermaid diagram definition here...

Example:
flowchart TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Success]
    B -->|No| D[Failure]"
                  value={customDefinition}
                  onChange={(e) => setCustomDefinition(e.target.value)}
                  rows={12}
                  className="font-mono text-sm"
                />
                <Button
                  onClick={() => setUseCustom(true)}
                  disabled={!customDefinition.trim()}
                  className="w-full"
                >
                  Render Custom Diagram
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Live Preview</CardTitle>
                <CardDescription>
                  Your custom diagram will appear here with all interactive features
                </CardDescription>
              </CardHeader>
              <CardContent>
                {useCustom && customDefinition.trim() ? (
                  <MermaidSimple
                    definition={customDefinition}
                    title="Custom Diagram"
                    showToolbar={true}
                    className="w-full"
                  />
                ) : (
                  <div className="flex items-center justify-center p-8 text-muted-foreground border border-dashed rounded-lg">
                    <p>Enter a diagram definition and click "Render Custom Diagram" to see it here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
