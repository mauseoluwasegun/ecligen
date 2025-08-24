"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  IconCheck,
  IconArrowRight,
  IconKey,
  IconSettings,
  IconRobot,
  IconLock,
  IconLockOpen
} from "@tabler/icons-react";
import { Icons } from "@/components/ui/icons";

export default function TestQwenAlwaysAvailablePage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">🔓 Qwen3 235B A22B Now Always Available</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Model configuration updated from BYOK to "always" available using environment variables
        </p>
      </div>

      {/* Change Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconCheck className="h-5 w-5 text-green-600" />
            Configuration Successfully Updated
          </CardTitle>
          <CardDescription>
            Qwen3 235B A22B is now available immediately without requiring manual API key configuration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-red-600 flex items-center gap-2">
                <IconLock className="h-4 w-4" />
                Before (BYOK)
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="h-4 w-4 text-red-600">❌</span>
                  <span><code>availableWhen: "byok"</code></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-4 w-4 text-red-600">❌</span>
                  <span>Required manual API key input</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-4 w-4 text-red-600">❌</span>
                  <span>Model appeared disabled by default</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-4 w-4 text-red-600">❌</span>
                  <span>Users had to configure in settings</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-green-600 flex items-center gap-2">
                <IconLockOpen className="h-4 w-4" />
                After (Always Available)
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><code>availableWhen: "always"</code></span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Uses <code>OPENROUTER_API_KEY</code> env var</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Model appears enabled immediately</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>No user configuration required</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>🔄 Configuration Changes</CardTitle>
          <CardDescription>Exact changes made to the model configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Before */}
          <div className="space-y-3">
            <h4 className="font-medium text-red-600">❌ Before (BYOK Configuration)</h4>
            <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-950">
              <pre className="text-sm text-red-700 dark:text-red-300 overflow-x-auto">
{`"qwen/qwen3-235b-a22b": {
  model: "qwen/qwen3-235b-a22b",
  provider: "openrouter" as const,
  modelName: "Qwen3 235B A22B",
  canReason: true,
  supportsWebSearch: false,
  supportsVision: false,
  icon: "qwen" as const,
  availableWhen: "byok" as const,        // ← Required manual key
  apiKeyEnv: "OPENROUTER_API_KEY",
  canUseTools: true,
}`}
              </pre>
            </div>
          </div>

          <div className="flex justify-center">
            <IconArrowRight className="h-6 w-6 text-blue-600" />
          </div>

          {/* After */}
          <div className="space-y-3">
            <h4 className="font-medium text-green-600">✅ After (Always Available Configuration)</h4>
            <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
              <pre className="text-sm text-green-700 dark:text-green-300 overflow-x-auto">
{`"qwen/qwen3-235b-a22b": {
  model: "qwen/qwen3-235b-a22b",
  provider: "openrouter" as const,
  modelName: "Qwen3 235B A22B",
  canReason: true,
  supportsWebSearch: false,
  supportsVision: false,
  icon: "qwen" as const,
  availableWhen: "always" as const,      // ← Now always available
  apiKeyEnv: "OPENROUTER_API_KEY",
  canUseTools: true,
}`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Consistency with DeepSeek R1 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Icons.deepseek className="h-5 w-5" />
            Consistency with DeepSeek R1
          </CardTitle>
          <CardDescription>Qwen3 235B A22B now follows the same pattern as DeepSeek R1</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">DeepSeek R1 Configuration</h4>
              <div className="p-3 border rounded bg-muted/50 text-sm">
                <div className="space-y-1">
                  <div><strong>Provider:</strong> openrouter</div>
                  <div><strong>Available When:</strong> always</div>
                  <div><strong>API Key Env:</strong> OPENROUTER_API_KEY</div>
                  <div><strong>Reasoning:</strong> ✅ true</div>
                  <div><strong>Tools:</strong> ❌ false</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-orange-600">Qwen3 235B A22B Configuration</h4>
              <div className="p-3 border rounded bg-muted/50 text-sm">
                <div className="space-y-1">
                  <div><strong>Provider:</strong> openrouter</div>
                  <div><strong>Available When:</strong> always</div>
                  <div><strong>API Key Env:</strong> OPENROUTER_API_KEY</div>
                  <div><strong>Reasoning:</strong> ✅ true</div>
                  <div><strong>Tools:</strong> ✅ true</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <strong>✅ Perfect Consistency:</strong> Both models now use the same availability pattern, 
              sharing the OPENROUTER_API_KEY environment variable and appearing enabled by default.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* User Experience Impact */}
      <Card>
        <CardHeader>
          <CardTitle>👤 User Experience Impact</CardTitle>
          <CardDescription>How this change improves the user experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✅ Immediate Benefits</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Model appears enabled immediately</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>No settings configuration required</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Consistent with other OpenRouter models</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Simplified onboarding process</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">🔧 Technical Advantages</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Uses centralized environment variable</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Easier deployment and configuration</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Consistent API key management</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Reduced user support requests</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Environment Variable Setup */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconKey className="h-5 w-5 text-blue-600" />
            Environment Variable Setup
          </CardTitle>
          <CardDescription>How to configure the OPENROUTER_API_KEY for both models</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 border rounded-lg bg-muted/50">
            <h4 className="font-medium mb-2">📁 .env.local Configuration</h4>
            <div className="bg-black text-green-400 p-3 rounded font-mono text-sm">
              <div># OpenRouter API Key (Required for DeepSeek R1 and Qwen3 235B A22B)</div>
              <div>OPENROUTER_API_KEY=sk-or-v1-your-api-key-here</div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 border rounded bg-blue-50 dark:bg-blue-950">
              <h5 className="font-medium text-blue-800 dark:text-blue-200 mb-2">✅ Models Using This Key</h5>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                <li>• DeepSeek R1 (deepseek/deepseek-r1-0528:free)</li>
                <li>• Qwen3 235B A22B (qwen/qwen3-235b-a22b)</li>
              </ul>
            </div>
            
            <div className="p-3 border rounded bg-green-50 dark:bg-green-950">
              <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">🎯 Benefits</h5>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• Single API key for multiple models</li>
                <li>• Centralized configuration</li>
                <li>• Easier maintenance</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preserved Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconRobot className="h-5 w-5 text-purple-600" />
            Preserved Model Capabilities
          </CardTitle>
          <CardDescription>All model features and capabilities remain unchanged</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-purple-600">🧠 Core Capabilities</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Reasoning:</strong> Advanced thinking mode</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Tool Use:</strong> Agent capabilities</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Context:</strong> 32K-131K tokens</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Languages:</strong> 100+ supported</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-orange-600">🔧 Technical Specs</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Model ID:</strong> qwen/qwen3-235b-a22b</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Provider:</strong> OpenRouter</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Parameters:</strong> 235B total, 22B active</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span><strong>Architecture:</strong> MoE (Mixture of Experts)</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Summary */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            ✅ Configuration Update Complete
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="space-y-3 text-sm">
            <p><strong>Qwen3 235B A22B is now "always" available!</strong></p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div>✅ Changed from BYOK to "always"</div>
                <div>✅ Uses OPENROUTER_API_KEY env var</div>
                <div>✅ Appears enabled by default</div>
              </div>
              <div className="space-y-1">
                <div>✅ Consistent with DeepSeek R1</div>
                <div>✅ All capabilities preserved</div>
                <div>✅ No user configuration needed</div>
              </div>
            </div>
            <p className="mt-3"><strong>The model is now ready to use immediately with the environment variable setup!</strong></p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
