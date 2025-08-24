"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  IconCheck,
  IconBrain,
  IconKey,
  IconRobot,
  IconCode,
  IconLanguage,
  IconSettings
} from "@tabler/icons-react";
import { Icons } from "@/components/ui/icons";

export default function TestQwenModelPage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">🤖 Qwen3 235B A22B Model Added</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Testing the new Qwen3 235B A22B model integration from OpenRouter
        </p>
      </div>

      {/* Model Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Icons.qwen className="h-6 w-6" />
            Qwen3 235B A22B Model Successfully Added
          </CardTitle>
          <CardDescription>
            Advanced 235B parameter mixture-of-experts (MoE) model with 22B activated parameters per forward pass
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600 flex items-center gap-2">
                <IconRobot className="h-4 w-4" />
                Model Specifications
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>235B</strong> total parameters</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>22B</strong> activated parameters per forward pass</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>32K</strong> token context window (extends to 131K)</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Mixture-of-Experts (MoE) architecture</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-purple-600 flex items-center gap-2">
                <IconBrain className="h-4 w-4" />
                Key Capabilities
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Advanced reasoning and thinking mode</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Complex math and code tasks</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>100+ languages and dialects support</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Agent tool-calling capabilities</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Details */}
      <Card>
        <CardHeader>
          <CardTitle>⚙️ Implementation Details</CardTitle>
          <CardDescription>Technical changes made to add the Qwen3 235B A22B model</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-blue-600">📁 Files Modified</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-2 border rounded bg-background">
                  <Badge variant="outline">Modified</Badge>
                  <code className="text-sm">config/models.ts</code>
                  <span className="text-xs text-muted-foreground">- Added model configuration</span>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded bg-background">
                  <Badge variant="outline">Modified</Badge>
                  <code className="text-sm">components/ui/icons.tsx</code>
                  <span className="text-xs text-muted-foreground">- Added Qwen icon</span>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded bg-background">
                  <Badge variant="outline">Modified</Badge>
                  <code className="text-sm">README.md</code>
                  <span className="text-xs text-muted-foreground">- Updated documentation</span>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-green-600">✅ Model Configuration</h4>
              <div className="space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium">Model ID:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">qwen/qwen3-235b-a22b</code>
                  </div>
                  <div>
                    <p className="font-medium">Provider:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">openrouter</code>
                  </div>
                  <div>
                    <p className="font-medium">Display Name:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">Qwen3 235B A22B</code>
                  </div>
                  <div>
                    <p className="font-medium">Availability:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">byok (Bring Your Own Key)</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-purple-600">🎯 Feature Flags</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4 text-green-600" />
                    <span><strong>canReason:</strong> true</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4 text-green-600" />
                    <span><strong>canUseTools:</strong> true</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 text-gray-400">❌</span>
                    <span><strong>supportsWebSearch:</strong> false</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 text-gray-400">❌</span>
                    <span><strong>supportsVision:</strong> false</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconKey className="h-5 w-5 text-blue-600" />
            How to Use Qwen3 235B A22B
          </CardTitle>
          <CardDescription>Step-by-step guide to access the new model</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
              <h4 className="font-medium mb-2 text-blue-800 dark:text-blue-200">1. Get OpenRouter API Key</h4>
              <ol className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                <li>• Visit <a href="https://openrouter.ai" className="underline" target="_blank" rel="noopener noreferrer">openrouter.ai</a></li>
                <li>• Create an account or sign in</li>
                <li>• Navigate to API Keys section</li>
                <li>• Generate a new API key</li>
                <li>• Copy the key for next step</li>
              </ol>
            </div>

            <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
              <h4 className="font-medium mb-2 text-green-800 dark:text-green-200">2. Configure Environment</h4>
              <div className="space-y-2 text-sm text-green-700 dark:text-green-300">
                <p>Add your OpenRouter API key to your <code>.env.local</code> file:</p>
                <div className="bg-muted p-3 rounded font-mono text-xs">
                  OPENROUTER_API_KEY=your_openrouter_key_here
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-purple-50 dark:bg-purple-950">
              <h4 className="font-medium mb-2 text-purple-800 dark:text-purple-200">3. Access the Model</h4>
              <ol className="space-y-1 text-sm text-purple-700 dark:text-purple-300">
                <li>1. Start a new chat conversation</li>
                <li>2. Click on the model selector</li>
                <li>3. Look for "Qwen3 235B A22B" in the list</li>
                <li>4. Select the model to start chatting</li>
                <li>5. Enjoy advanced reasoning capabilities!</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconBrain className="h-5 w-5 text-purple-600" />
            Model Capabilities & Use Cases
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600 flex items-center gap-2">
                <IconCode className="h-4 w-4" />
                Technical Tasks
              </h4>
              <ul className="space-y-2 text-sm">
                <li>• Complex programming and debugging</li>
                <li>• Mathematical problem solving</li>
                <li>• Algorithm design and optimization</li>
                <li>• Code review and refactoring</li>
                <li>• System architecture planning</li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600 flex items-center gap-2">
                <IconLanguage className="h-4 w-4" />
                Language & Reasoning
              </h4>
              <ul className="space-y-2 text-sm">
                <li>• Multi-language conversations (100+ languages)</li>
                <li>• Advanced logical reasoning</li>
                <li>• Creative writing and content generation</li>
                <li>• Document analysis and summarization</li>
                <li>• Research and information synthesis</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Information */}
      <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
        <CardHeader>
          <CardTitle className="text-orange-800 dark:text-orange-200">
            💰 Pricing Information
          </CardTitle>
        </CardHeader>
        <CardContent className="text-orange-700 dark:text-orange-300">
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div><strong>Input Tokens:</strong> $0.13 per 1M tokens</div>
              <div><strong>Output Tokens:</strong> $0.60 per 1M tokens</div>
              <div><strong>Context Window:</strong> 40,960 tokens (32K native, 131K extended)</div>
            </div>
            <div className="space-y-2">
              <div><strong>Model Type:</strong> Mixture-of-Experts (MoE)</div>
              <div><strong>Provider:</strong> OpenRouter</div>
              <div><strong>Billing:</strong> Pay-per-use through OpenRouter</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Summary */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            ✅ Integration Complete
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="space-y-3 text-sm">
            <p><strong>The Qwen3 235B A22B model has been successfully integrated!</strong></p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div>✅ Model configuration added</div>
                <div>✅ Icon and branding implemented</div>
                <div>✅ OpenRouter provider configured</div>
              </div>
              <div className="space-y-1">
                <div>✅ BYOK (Bring Your Own Key) setup</div>
                <div>✅ Documentation updated</div>
                <div>✅ All existing functionality preserved</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
