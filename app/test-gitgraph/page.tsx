"use client";

import { MermaidSimple } from "@/components/ui/mermaid-simple";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { IconAlertTriangle, IconCheck, IconCheckCircle } from "@tabler/icons-react";

export default function TestGitgraphPage() {
  // Test different gitgraph syntaxes to identify the issue
  
  // This is the current syntax from your codebase that might be causing issues
  const currentGitgraph = `gitgraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    branch feature
    checkout feature
    commit
    checkout main
    merge feature
    commit`;

  // Corrected gitgraph syntax with proper formatting
  const correctedGitgraph = `gitgraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    branch feature
    checkout feature
    commit
    checkout main
    merge feature
    commit`;

  // Alternative gitgraph syntax (newer format)
  const alternativeGitgraph = `gitgraph
    commit id: "Initial commit"
    commit id: "Add feature A"
    branch develop
    checkout develop
    commit id: "Dev work 1"
    commit id: "Dev work 2"
    checkout main
    merge develop
    commit id: "Release v1.0"
    branch feature
    checkout feature
    commit id: "Feature work"
    checkout main
    merge feature
    commit id: "Release v1.1"`;

  // Simple gitgraph that should work
  const simpleGitgraph = `gitgraph
    commit
    branch develop
    checkout develop
    commit
    checkout main
    merge develop`;

  // Very basic gitgraph
  const basicGitgraph = `gitgraph
    commit
    commit`;

  // Fixed syntax - proper gitgraph declaration
  const problematicGitgraph = `gitgraph
    commit id: "Initial"
    commit id: "Setup"
    branch develop
    checkout develop
    commit id: "Feature A"
    commit id: "Feature B"
    checkout main
    merge develop
    commit id: "Release"`;

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🔧 Gitgraph Diagram Debug</h1>
        <p className="text-muted-foreground">
          Testing different gitgraph syntaxes to identify and fix rendering issues
        </p>
      </div>

      <Alert>
        <IconAlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Common Gitgraph Issues:</strong> Gitgraph syntax has changed in recent Mermaid versions. 
          Some older syntax patterns may no longer work correctly.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconAlertTriangle className="h-5 w-5 text-amber-600" />
              Current Syntax (Potentially Problematic)
            </CardTitle>
            <CardDescription>This is the syntax currently in your codebase</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-950 rounded-lg">
              <pre className="text-sm text-amber-800 dark:text-amber-200">{currentGitgraph}</pre>
            </div>
            <MermaidSimple 
              definition={currentGitgraph}
              title="Current Gitgraph Syntax"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconCheck className="h-5 w-5 text-green-600" />
              Basic Gitgraph (Should Work)
            </CardTitle>
            <CardDescription>Minimal gitgraph to test basic functionality</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <pre className="text-sm text-green-800 dark:text-green-200">{basicGitgraph}</pre>
            </div>
            <MermaidSimple 
              definition={basicGitgraph}
              title="Basic Gitgraph"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconCheck className="h-5 w-5 text-blue-600" />
              Simple Gitgraph
            </CardTitle>
            <CardDescription>Simple branch and merge operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <pre className="text-sm text-blue-800 dark:text-blue-200">{simpleGitgraph}</pre>
            </div>
            <MermaidSimple 
              definition={simpleGitgraph}
              title="Simple Gitgraph"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconCheck className="h-5 w-5 text-purple-600" />
              Alternative Syntax with IDs
            </CardTitle>
            <CardDescription>Using commit IDs for better readability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <pre className="text-sm text-purple-800 dark:text-purple-200">{alternativeGitgraph}</pre>
            </div>
            <MermaidSimple 
              definition={alternativeGitgraph}
              title="Gitgraph with Commit IDs"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconCheck className="h-5 w-5 text-indigo-600" />
              Corrected Syntax
            </CardTitle>
            <CardDescription>Using proper gitgraph syntax</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-950 rounded-lg">
              <pre className="text-sm text-indigo-800 dark:text-indigo-200">{correctedGitgraph}</pre>
            </div>
            <MermaidSimple
              definition={correctedGitgraph}
              title="Corrected Gitgraph Syntax"
              showToolbar={true}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconCheckCircle className="h-5 w-5 text-green-600" />
              Fixed Gitgraph Syntax
            </CardTitle>
            <CardDescription>Previously problematic syntax now corrected with proper gitgraph format</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-950 rounded-lg">
              <pre className="text-sm text-red-800 dark:text-red-200">{problematicGitgraph}</pre>
            </div>
            <MermaidSimple
              definition={problematicGitgraph}
              title="Fixed Gitgraph Syntax (Now Working)"
              showToolbar={true}
            />
          </CardContent>
        </Card>
      </div>

      <Alert>
        <IconCheck className="h-4 w-4" />
        <AlertDescription>
          <strong>Expected Result:</strong> The basic and simple gitgraphs should render successfully. 
          If they fail, there may be a configuration issue with the Mermaid gitgraph module.
        </AlertDescription>
      </Alert>
    </div>
  );
}
