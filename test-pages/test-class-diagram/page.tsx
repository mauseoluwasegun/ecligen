"use client";

import { MermaidSimple } from "@/components/ui/mermaid-simple";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TestClassDiagramPage() {
  // Test different class diagram syntaxes
  const simpleClassDiagram = `classDiagram
    class Animal {
        +name: string
        +speak()
    }`;

  const complexClassDiagram = `classDiagram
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
    
    User ||--o{ Post : creates
    Post ||--o{ Comment : has
    User ||--o{ Comment : writes`;

  const relationshipClassDiagram = `classDiagram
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
    
    Component <|-- MermaidDiagram`;

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🧪 Class Diagram Test</h1>
        <p className="text-muted-foreground">
          Testing different class diagram syntaxes to identify rendering issues
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Simple Class Diagram</CardTitle>
            <CardDescription>Basic class with properties and methods</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={simpleClassDiagram}
              title="Simple Animal Class"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Complex Class Diagram</CardTitle>
            <CardDescription>Multiple classes with relationships</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={complexClassDiagram}
              title="Blog System Classes"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inheritance Class Diagram</CardTitle>
            <CardDescription>Classes with inheritance relationships</CardDescription>
          </CardHeader>
          <CardContent>
            <MermaidSimple 
              definition={relationshipClassDiagram}
              title="Component Inheritance"
              showToolbar={true}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
