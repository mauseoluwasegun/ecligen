"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  IconCheck,
  IconX,
  IconKey,
  IconSettings,
  IconArrowRight,
  IconAlertCircle,
  IconExternalLink
} from "@tabler/icons-react";
import { Icons } from "@/components/ui/icons";
import Link from "next/link";

export default function TestApiKeySetupPage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">🔑 API Key Setup Guide</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Complete guide to enable Qwen3 235B A22B model by adding your OpenRouter API key
        </p>
      </div>

      {/* Problem Explanation */}
      <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
        <CardHeader>
          <CardTitle className="text-orange-800 dark:text-orange-200 flex items-center gap-2">
            <IconAlertCircle className="h-5 w-5" />
            Why is Qwen3 235B A22B Disabled?
          </CardTitle>
        </CardHeader>
        <CardContent className="text-orange-700 dark:text-orange-300">
          <div className="space-y-3 text-sm">
            <p><strong>The model appears grayed out because it's a BYOK (Bring Your Own Key) model.</strong></p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <IconX className="h-4 w-4 text-red-600" />
                  <span>No OpenRouter API key detected</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconX className="h-4 w-4 text-red-600" />
                  <span>Model automatically disabled for security</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>This is expected behavior</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Easy to fix with API key</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step-by-Step Solution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconKey className="h-5 w-5 text-blue-600" />
            Step-by-Step Solution
          </CardTitle>
          <CardDescription>Follow these steps to enable the Qwen3 235B A22B model</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-100 text-blue-800">Step 1</Badge>
              <h4 className="font-medium">Get OpenRouter API Key</h4>
            </div>
            <div className="pl-6 space-y-3">
              <ol className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                  <span>Visit <a href="https://openrouter.ai" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline inline-flex items-center gap-1">openrouter.ai <IconExternalLink className="h-3 w-3" /></a></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                  <span>Create an account or sign in</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                  <span>Navigate to <strong>API Keys</strong> section</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">4</span>
                  <span>Click <strong>"Create Key"</strong> or <strong>"Generate New Key"</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">5</span>
                  <span>Copy the generated API key (starts with <code className="bg-muted px-1 rounded">sk-or-v1-...</code>)</span>
                </li>
              </ol>
            </div>
          </div>

          <div className="flex justify-center">
            <IconArrowRight className="h-6 w-6 text-blue-600" />
          </div>

          {/* Step 2 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge className="bg-green-100 text-green-800">Step 2</Badge>
              <h4 className="font-medium">Add API Key to Application</h4>
            </div>
            <div className="pl-6 space-y-3">
              <ol className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                  <span>Click the <IconSettings className="h-4 w-4 inline mx-1" /> settings icon in the bottom left sidebar</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                  <span>Select <strong>"Settings"</strong> from the dropdown menu</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                  <span>Click on the <strong>"Keys"</strong> tab</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-medium">4</span>
                  <span>Find the <strong>"openrouter"</strong> section</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-medium">5</span>
                  <span>Paste your OpenRouter API key in the input field</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-xs font-medium">6</span>
                  <span>Click <strong>"Save Changes"</strong></span>
                </li>
              </ol>
              
              <div className="mt-4">
                <Link href="/settings">
                  <Button className="w-full">
                    <IconSettings className="h-4 w-4 mr-2" />
                    Go to Settings Page
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <IconArrowRight className="h-6 w-6 text-green-600" />
          </div>

          {/* Step 3 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge className="bg-purple-100 text-purple-800">Step 3</Badge>
              <h4 className="font-medium">Select Qwen3 235B A22B Model</h4>
            </div>
            <div className="pl-6 space-y-3">
              <ol className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                  <span>Return to the main chat interface</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                  <span>Click the model selector (circular icon with current model)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                  <span>Look for <strong>"Qwen3 235B A22B"</strong> - it should now be enabled!</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-xs font-medium">4</span>
                  <span>Click to select the model</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-xs font-medium">5</span>
                  <span>Start chatting with Qwen3 235B A22B! 🎉</span>
                </li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Information */}
      <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
        <CardHeader>
          <CardTitle className="text-blue-800 dark:text-blue-200">
            🔒 Security & Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="text-blue-700 dark:text-blue-300">
          <div className="space-y-3 text-sm">
            <p><strong>Your API keys are stored securely in your browser's local storage.</strong></p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Keys never leave your browser</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Not stored on our servers</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Encrypted in browser storage</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>You maintain full control</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Troubleshooting */}
      <Card>
        <CardHeader>
          <CardTitle>🔧 Troubleshooting</CardTitle>
          <CardDescription>Common issues and solutions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-red-600">❌ Model Still Disabled After Adding Key</h4>
              <ul className="space-y-1 text-sm">
                <li>• Make sure you clicked <strong>"Save Changes"</strong> in settings</li>
                <li>• Refresh the page and try again</li>
                <li>• Check that the API key is valid and active</li>
                <li>• Verify you have sufficient credits in your OpenRouter account</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-yellow-600">⚠️ API Key Format Issues</h4>
              <ul className="space-y-1 text-sm">
                <li>• OpenRouter keys start with <code className="bg-muted px-1 rounded">sk-or-v1-</code></li>
                <li>• Make sure there are no extra spaces or characters</li>
                <li>• Copy the entire key including the prefix</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h4 className="font-medium mb-2 text-blue-600">ℹ️ Model Not Appearing</h4>
              <ul className="space-y-1 text-sm">
                <li>• Check browser console for any JavaScript errors</li>
                <li>• Try hard refresh (Ctrl+F5 or Cmd+Shift+R)</li>
                <li>• Clear browser cache and reload</li>
                <li>• Make sure you're on the latest version of the application</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Indicators */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            ✅ Success Indicators
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="space-y-3 text-sm">
            <p><strong>You'll know it's working when:</strong></p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Icons.qwen className="h-4 w-4" />
                  <span>Qwen icon appears in model selector</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>"Qwen3 235B A22B" is clickable (not grayed out)</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Model selection changes to Qwen</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>You can start chatting immediately</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
