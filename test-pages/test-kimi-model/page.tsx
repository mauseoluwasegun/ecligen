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
  IconSettings,
  IconTool,
  IconWorld,
  IconEye
} from "@tabler/icons-react";
import { Icons } from "@/components/ui/icons";
import { getModelConfig, getAvailableModelsWithCategories } from "@/lib/models";
import { modelsConfig } from "@/config/models";

export default function TestKimiModelPage() {
  // Test the model configuration
  const kimiModel = modelsConfig["moonshotai/kimi-k2:free"];
  const availableModels = getAvailableModelsWithCategories();
  const kimiInAvailable = availableModels.find(m => m.model === "moonshotai/kimi-k2:free");

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">🌙 Kimi K2 Model Added</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Testing the new Kimi K2 model integration from Moonshot AI via OpenRouter
        </p>
      </div>

      {/* Model Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Icons.kimi className="h-5 w-5" />
            Model Status
          </CardTitle>
          <CardDescription>Verification of Kimi K2 model configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-green-500" />
              <span className="text-sm">Model Configuration: {kimiModel ? "✅ Found" : "❌ Missing"}</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-green-500" />
              <span className="text-sm">Available Models List: {kimiInAvailable ? "✅ Included" : "❌ Missing"}</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-green-500" />
              <span className="text-sm">Icon: {kimiModel?.icon === "kimi" ? "✅ Correct" : "❌ Wrong"}</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-green-500" />
              <span className="text-sm">Category: {kimiInAvailable?.category === "Reasoning" ? "✅ Reasoning" : "❌ Wrong"}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle>🚀 Model Capabilities</CardTitle>
          <CardDescription>Features and capabilities of the Kimi K2 model</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <IconBrain className={`h-8 w-8 mb-2 ${kimiModel?.canReason ? 'text-blue-500' : 'text-gray-400'}`} />
              <span className="text-sm font-medium">Reasoning</span>
              <Badge variant={kimiModel?.canReason ? "default" : "secondary"}>
                {kimiModel?.canReason ? "Supported" : "Not Supported"}
              </Badge>
            </div>
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <IconTool className={`h-8 w-8 mb-2 ${kimiModel?.canUseTools ? 'text-purple-500' : 'text-gray-400'}`} />
              <span className="text-sm font-medium">Tools</span>
              <Badge variant={kimiModel?.canUseTools ? "default" : "secondary"}>
                {kimiModel?.canUseTools ? "Supported" : "Not Supported"}
              </Badge>
            </div>
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <IconWorld className={`h-8 w-8 mb-2 ${kimiModel?.supportsWebSearch ? 'text-green-500' : 'text-gray-400'}`} />
              <span className="text-sm font-medium">Web Search</span>
              <Badge variant={kimiModel?.supportsWebSearch ? "default" : "secondary"}>
                {kimiModel?.supportsWebSearch ? "Supported" : "Not Supported"}
              </Badge>
            </div>
            <div className="flex flex-col items-center p-4 border rounded-lg">
              <IconEye className={`h-8 w-8 mb-2 ${kimiModel?.supportsVision ? 'text-purple-500' : 'text-gray-400'}`} />
              <span className="text-sm font-medium">Vision</span>
              <Badge variant={kimiModel?.supportsVision ? "default" : "secondary"}>
                {kimiModel?.supportsVision ? "Supported" : "Not Supported"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Details */}
      <Card>
        <CardHeader>
          <CardTitle>⚙️ Implementation Details</CardTitle>
          <CardDescription>Technical changes made to add the Kimi K2 model</CardDescription>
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
                  <span className="text-xs text-muted-foreground">- Added Kimi icon</span>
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
                    <code className="text-xs bg-muted px-2 py-1 rounded">{kimiModel?.model}</code>
                  </div>
                  <div>
                    <p className="font-medium">Provider:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{kimiModel?.provider}</code>
                  </div>
                  <div>
                    <p className="font-medium">Display Name:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{kimiModel?.modelName}</code>
                  </div>
                  <div>
                    <p className="font-medium">Availability:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{kimiModel?.availableWhen}</code>
                  </div>
                  <div>
                    <p className="font-medium">API Key:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{kimiModel?.apiKeyEnv}</code>
                  </div>
                  <div>
                    <p className="font-medium">Icon:</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{kimiModel?.icon}</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-purple-600">🔧 Integration Points</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-500" />
                  <span>OpenRouter provider integration (existing)</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-500" />
                  <span>Model selection dropdown</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-500" />
                  <span>Capability icons display</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-500" />
                  <span>Reasoning category placement</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-500" />
                  <span>API key management</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>📖 Usage Instructions</CardTitle>
          <CardDescription>How to use the Kimi K2 model</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge className="mt-1">1</Badge>
              <div>
                <p className="font-medium">Set OpenRouter API Key</p>
                <p className="text-sm text-muted-foreground">
                  Add your OpenRouter API key to environment variables or provide it in the UI
                </p>
                <code className="text-xs bg-muted px-2 py-1 rounded block mt-1">
                  OPENROUTER_API_KEY=your_key_here
                </code>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge className="mt-1">2</Badge>
              <div>
                <p className="font-medium">Select Model</p>
                <p className="text-sm text-muted-foreground">
                  Choose "Kimi K2" from the model dropdown in the Reasoning category
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Badge className="mt-1">3</Badge>
              <div>
                <p className="font-medium">Start Chatting</p>
                <p className="text-sm text-muted-foreground">
                  The model supports reasoning tasks and tool usage for enhanced capabilities
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
