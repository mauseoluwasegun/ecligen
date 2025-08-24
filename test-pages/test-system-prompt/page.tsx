"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  IconCheck,
  IconX,
  IconAlertCircle,
  IconCode,
  IconMessageCircle
} from "@tabler/icons-react";

export default function TestSystemPromptPage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">🔧 System Prompt Fix Test</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Testing the updated system prompt that prevents automatic Mermaid diagram generation
        </p>
      </div>

      {/* Fix Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconCheck className="h-5 w-5 text-green-600" />
            System Prompt Fix Applied
          </CardTitle>
          <CardDescription>
            Updated the AI system prompt to prevent automatic Mermaid diagram generation while preserving functionality when requested
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✅ What Changed</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Added explicit conditions for when to create diagrams</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Prevented automatic diagram generation</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Preserved full Mermaid functionality when requested</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Updated content strategy guidelines</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">🎯 Expected Behavior</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconX className="h-4 w-4 text-red-600" />
                  <span>No automatic diagrams for simple questions</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconX className="h-4 w-4 text-red-600" />
                  <span>No diagrams for general explanations</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Diagrams when explicitly requested</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Diagrams for complex processes when helpful</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Prompt Changes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconCode className="h-5 w-5 text-blue-600" />
            System Prompt Changes
          </CardTitle>
          <CardDescription>Specific modifications made to the AI system prompt</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-green-600">✅ Added Clear Conditions</h4>
              <div className="text-sm space-y-2">
                <p><strong>Before:</strong> "Use visual aids: Diagrams for processes"</p>
                <p><strong>After:</strong> "ONLY create diagrams when explicitly requested by the user OR when they would significantly enhance understanding of complex processes/relationships"</p>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-red-600">🚫 Added Explicit Restrictions</h4>
              <div className="text-sm space-y-2">
                <p><strong>New Rule:</strong> "DO NOT automatically generate diagrams for simple explanations, general responses, or routine questions"</p>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-blue-600">🔧 Preserved Functionality</h4>
              <div className="text-sm space-y-2">
                <p><strong>Added:</strong> "When diagrams ARE requested or needed, ensure full functionality by following these syntax rules"</p>
                <p>All existing Mermaid syntax rules and examples remain intact</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Testing Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconMessageCircle className="h-5 w-5 text-purple-600" />
            Testing Instructions
          </CardTitle>
          <CardDescription>How to verify the system prompt changes work correctly</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-red-600">❌ Should NOT Generate Diagrams</h4>
              <div className="space-y-2 text-sm">
                <div className="p-2 border rounded bg-background">
                  <p className="font-medium">Test Questions:</p>
                  <ul className="mt-1 space-y-1 text-muted-foreground">
                    <li>• "What is React?"</li>
                    <li>• "How do I install Node.js?"</li>
                    <li>• "Explain JavaScript functions"</li>
                    <li>• "What are the benefits of TypeScript?"</li>
                  </ul>
                </div>
                <p className="text-muted-foreground">These should get text-only responses without diagrams</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✅ Should Generate Diagrams</h4>
              <div className="space-y-2 text-sm">
                <div className="p-2 border rounded bg-background">
                  <p className="font-medium">Test Requests:</p>
                  <ul className="mt-1 space-y-1 text-muted-foreground">
                    <li>• "Create a flowchart for user authentication"</li>
                    <li>• "Show me a diagram of the React component lifecycle"</li>
                    <li>• "Draw an ER diagram for a blog database"</li>
                    <li>• "Make a sequence diagram for API calls"</li>
                  </ul>
                </div>
                <p className="text-muted-foreground">These should generate appropriate Mermaid diagrams</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File Changes */}
      <Card>
        <CardHeader>
          <CardTitle>📁 Modified Files</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-2 border rounded bg-background">
              <Badge variant="outline">Modified</Badge>
              <code className="text-sm">app/api/v1/chat/route.ts</code>
              <span className="text-sm text-muted-foreground">- Updated system prompt with diagram generation rules</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Indicators */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            ✅ Fix Successfully Applied
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="space-y-2 text-sm">
            <div><strong>✅ Automatic diagram generation disabled</strong> - AI will not create diagrams unless requested</div>
            <div><strong>✅ Explicit request handling preserved</strong> - Diagrams still work when user asks for them</div>
            <div><strong>✅ All Mermaid functionality intact</strong> - Syntax rules and examples remain unchanged</div>
            <div><strong>✅ Content strategy updated</strong> - Visual aids used judiciously rather than automatically</div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
        <CardHeader>
          <CardTitle className="text-blue-800 dark:text-blue-200">
            🎯 Next Steps
          </CardTitle>
        </CardHeader>
        <CardContent className="text-blue-700 dark:text-blue-300">
          <ol className="space-y-2 text-sm">
            <li>1. <strong>Test the changes:</strong> Ask the AI simple questions and verify no automatic diagrams are generated</li>
            <li>2. <strong>Test explicit requests:</strong> Ask for specific diagrams and verify they are created correctly</li>
            <li>3. <strong>Monitor behavior:</strong> Observe AI responses over time to ensure the fix is working</li>
            <li>4. <strong>Adjust if needed:</strong> Fine-tune the prompt if any edge cases are discovered</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
