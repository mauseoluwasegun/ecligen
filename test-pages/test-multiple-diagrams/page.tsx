"use client";

import { MermaidFast } from "@/components/ui/mermaid-fast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function TestMultipleDiagramsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const diagrams = [
    {
      id: 'flow1',
      title: 'User Authentication Flow',
      definition: `flowchart TD
        A[User Login] --> B{"Valid Credentials?"}
        B -->|"Yes"| C[Generate Token]
        B -->|"No"| D[Show Error]
        C --> E["Redirect to Dashboard"]
        D --> A`
    },
    {
      id: 'flow2',
      title: 'Data Processing Pipeline',
      definition: `flowchart LR
        A[Raw Data] --> B[Validation]
        B --> C[Transformation]
        C --> D[Storage]
        D --> E[Analytics]
        E --> F[Reports]`
    },
    {
      id: 'sequence1',
      title: 'API Request Flow',
      definition: `sequenceDiagram
        participant Client
        participant Gateway
        participant Service
        participant Database
        
        Client->>Gateway: Request
        Gateway->>Service: Forward
        Service->>Database: Query
        Database-->>Service: Data
        Service-->>Gateway: Response
        Gateway-->>Client: Result`
    },
    {
      id: 'er1',
      title: 'E-commerce Database',
      definition: `erDiagram
        User ||--o{ Order : "places"
        Order ||--o{ OrderItem : "contains"
        Product ||--o{ OrderItem : "included in"
        Category ||--o{ Product : "has"`
    },
    {
      id: 'class1',
      title: 'Payment System Classes',
      definition: `classDiagram
        class PaymentProcessor {
          +processPayment()
          +validateCard()
          +sendReceipt()
        }
        class CreditCard {
          +number: string
          +expiry: date
          +validate()
        }
        class Transaction {
          +amount: decimal
          +timestamp: datetime
          +status: string
        }
        PaymentProcessor --> CreditCard
        PaymentProcessor --> Transaction`
    },
    {
      id: 'state1',
      title: 'Order State Machine',
      definition: `stateDiagram-v2
        [*] --> Pending
        Pending --> Processing : "payment confirmed"
        Processing --> Shipped : "items packed"
        Shipped --> Delivered : "package received"
        Processing --> Cancelled : "payment failed"
        Pending --> Cancelled : "user cancelled"
        Delivered --> [*]
        Cancelled --> [*]`
    },
    {
      id: 'pie1',
      title: 'Sales by Category',
      definition: `pie title Sales Distribution
        "Electronics" : 42
        "Clothing" : 28
        "Books" : 15
        "Home & Garden" : 10
        "Sports" : 5`
    },
    {
      id: 'gantt1',
      title: 'Project Timeline',
      definition: `gantt
        title Development Timeline
        dateFormat YYYY-MM-DD
        section Planning
        Requirements :done, req, 2024-01-01, 2024-01-15
        Design :done, des, 2024-01-10, 2024-01-25
        section Development
        Backend :active, dev1, 2024-01-20, 2024-02-15
        Frontend :dev2, 2024-02-01, 2024-02-28
        section Testing
        Unit Tests :test1, 2024-02-15, 2024-03-01
        Integration :test2, 2024-02-25, 2024-03-10`
    }
  ];

  const handleRefreshAll = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🔄 Multiple Diagrams Test</h1>
        <p className="text-muted-foreground">
          Testing SVG export functionality with multiple Mermaid diagrams
        </p>
        
        <div className="flex justify-center gap-3 flex-wrap">
          <Badge variant="secondary">📊 {diagrams.length} Diagrams</Badge>
          <Badge variant="secondary">🔄 Rapid Rendering</Badge>
          <Badge variant="secondary">📥 Export Testing</Badge>
          <Badge variant="secondary">🎯 SVG Handling</Badge>
        </div>

        <Button onClick={handleRefreshAll} className="mt-4">
          🔄 Refresh All Diagrams
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>🔧 SVG Export Fix</CardTitle>
          <CardDescription>Improvements for multiple diagram handling</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 text-green-600">✅ Fixed Issues</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span><strong>SVG Not Found:</strong> Added DOM settling delay and fallback</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span><strong>Race Conditions:</strong> Unique instance IDs prevent conflicts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span><strong>Rapid Rendering:</strong> Improved SVG element detection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span><strong>Export Reliability:</strong> Fallback to stored SVG content</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-blue-600">🎯 How It Works</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>DOM Settling:</strong> 100ms delay before SVG lookup</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Content Fallback:</strong> Uses stored SVG if DOM element missing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Unique IDs:</strong> Each diagram gets instance + render ID</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Better Dimensions:</strong> Multiple fallback methods for sizing</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" key={refreshKey}>
        {diagrams.map((diagram, index) => (
          <Card key={`${diagram.id}-${refreshKey}`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center justify-between">
                {diagram.title}
                <Badge variant="outline" className="text-xs">
                  #{index + 1}
                </Badge>
              </CardTitle>
              <CardDescription className="text-xs">
                Click export button to test SVG handling
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MermaidFast
                definition={diagram.definition}
                title={diagram.title}
                showToolbar={true}
                className="w-full"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>🧪 Testing Instructions</CardTitle>
          <CardDescription>How to verify the SVG export fix</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">1. Rapid Export Test</h4>
              <p className="text-muted-foreground">
                Quickly hover over multiple diagrams and click their export buttons in rapid succession. 
                All exports should work without "SVG not found" errors.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">2. Refresh and Export</h4>
              <p className="text-muted-foreground">
                Click "Refresh All Diagrams" and immediately try exporting diagrams while they're still rendering. 
                The system should handle this gracefully.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">3. Multiple Simultaneous Exports</h4>
              <p className="text-muted-foreground">
                Try exporting multiple diagrams at the same time by quickly clicking several export buttons. 
                Each should generate a unique PNG file.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">4. Expected Behavior</h4>
              <ul className="text-muted-foreground space-y-1">
                <li>• All diagrams should export successfully</li>
                <li>• No "SVG not found" error messages</li>
                <li>• Unique filenames for each export</li>
                <li>• High-quality PNG output with proper backgrounds</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
