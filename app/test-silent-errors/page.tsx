'use client';

import { useState } from 'react';
import { MermaidFast } from '@/components/ui/mermaid-fast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TestSilentErrorsPage() {
  const [showInvalid, setShowInvalid] = useState(false);

  const validDiagram = `flowchart TD
    A[User Request] --> B{Valid?}
    B -->|Yes| C[Process]
    B -->|No| D[Error]
    C --> E[Success]`;

  const invalidDiagram = `flowchart TD
    A[Start] --> B[Process
    B --> C[End]`; // Missing closing bracket - will fail silently

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Silent Error Handling Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            This demonstrates the new silent error handling. Invalid diagrams will show loading, 
            then a clean empty state. No error messages are displayed to users.
          </p>
          
          <div className="flex gap-2 mb-4">
            <Button
              variant={!showInvalid ? "default" : "outline"}
              size="sm"
              onClick={() => setShowInvalid(false)}
            >
              Valid Diagram
            </Button>
            <Button
              variant={showInvalid ? "default" : "outline"}
              size="sm"
              onClick={() => setShowInvalid(true)}
            >
              Invalid Diagram (Silent Fail)
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {showInvalid ? 'Invalid Diagram (Will Fail Silently)' : 'Valid Diagram'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg p-4 bg-muted/20">
            <MermaidFast
              key={showInvalid ? 'invalid' : 'valid'} // Force re-render
              definition={showInvalid ? invalidDiagram : validDiagram}
              showToolbar={true}
              className="w-full"
            />
          </div>
          
          <div className="mt-4 p-3 bg-muted rounded text-xs">
            <strong>Expected behavior:</strong>
            <ul className="mt-1 space-y-1 text-muted-foreground">
              <li>• Valid diagram: Shows loading → renders diagram with toolbar</li>
              <li>• Invalid diagram: Shows loading → clean "No diagram available" state</li>
              <li>• No error messages, warnings, or retry buttons are shown</li>
              <li>• Errors are logged to browser console for debugging</li>
            </ul>
          </div>
          
          <details className="mt-4">
            <summary className="cursor-pointer text-sm font-medium">
              View Current Definition
            </summary>
            <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-x-auto">
              {showInvalid ? invalidDiagram : validDiagram}
            </pre>
            {showInvalid && (
              <p className="mt-2 text-xs text-muted-foreground">
                ⚠️ This diagram has a syntax error (missing closing bracket on line 2)
              </p>
            )}
          </details>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Developer Notes</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            <strong>For debugging:</strong> Open browser console to see error logs when invalid diagrams fail to render.
          </p>
          <p>
            <strong>User experience:</strong> Users only see loading states and successful renders. 
            Failed renders appear as clean empty states.
          </p>
          <p>
            <strong>Professional appearance:</strong> No error messages, warnings, or retry buttons 
            maintain a polished interface.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
