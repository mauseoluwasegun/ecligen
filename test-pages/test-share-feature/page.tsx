"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShareChatButton } from "@/components/share-chat-button";
import {
  IconShare,
  IconExternalLink,
  IconCopy,
  IconCheck,
  IconAlertCircle,
  IconUsers,
  IconGitBranch,
  IconEye
} from "@tabler/icons-react";
import { useState } from "react";

export default function TestShareFeaturePage() {
  const [demoStep, setDemoStep] = useState(1);

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🔗 Share Feature Test</h1>
        <p className="text-muted-foreground">
          Testing the new share conversation functionality in the header
        </p>
      </div>

      {/* Feature Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconShare className="h-5 w-5 text-blue-600" />
            Share Conversation Feature
          </CardTitle>
          <CardDescription>
            New share icon added to the header for easy conversation sharing
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto">
                <IconShare className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-medium">Share Button</h3>
              <p className="text-sm text-muted-foreground">
                Located in header next to settings icon
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto">
                <IconEye className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-medium">View & Read</h3>
              <p className="text-sm text-muted-foreground">
                Others can view the entire conversation
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto">
                <IconGitBranch className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-medium">Fork & Continue</h3>
              <p className="text-sm text-muted-foreground">
                Fork the conversation to continue chatting
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Header Location Demo */}
      <Card>
        <CardHeader>
          <CardTitle>📍 Header Integration</CardTitle>
          <CardDescription>Share icon placement in the application header</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg p-4 bg-muted/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gray-300 rounded"></div>
                <span className="text-sm text-muted-foreground">Sidebar Toggle</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <IconShare className="h-3 w-3" />
                  Share
                </Badge>
                <Badge variant="outline">Settings</Badge>
                <Badge variant="outline">Theme</Badge>
              </div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            ✅ Share icon is positioned between sidebar controls and settings/theme buttons
          </div>
        </CardContent>
      </Card>

      {/* Functionality Demo */}
      <Card>
        <CardHeader>
          <CardTitle>⚙️ Functionality Overview</CardTitle>
          <CardDescription>How the share feature works</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-blue-600">1</span>
              </div>
              <div>
                <h4 className="font-medium">Click Share Icon</h4>
                <p className="text-sm text-muted-foreground">
                  Share button is only enabled when you're in an active conversation
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-green-600">2</span>
              </div>
              <div>
                <h4 className="font-medium">Generate Share Link</h4>
                <p className="text-sm text-muted-foreground">
                  Click "Generate Link" to create a unique shareable URL
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-purple-600">3</span>
              </div>
              <div>
                <h4 className="font-medium">Share & Fork</h4>
                <p className="text-sm text-muted-foreground">
                  Copy link to share, others can view and fork the conversation
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features List */}
      <Card>
        <CardHeader>
          <CardTitle>✨ Key Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✅ What Users Can Do</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>View entire conversation history</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Fork conversation to continue chatting</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Copy messages and responses</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>One-click link copying</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">🔒 Privacy & Security</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconAlertCircle className="h-4 w-4 text-blue-600" />
                  <span>Only messages up to sharing point included</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconAlertCircle className="h-4 w-4 text-blue-600" />
                  <span>New messages after sharing not visible</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconAlertCircle className="h-4 w-4 text-blue-600" />
                  <span>Unique share IDs for each link</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconAlertCircle className="h-4 w-4 text-blue-600" />
                  <span>No access to private user data</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Testing Instructions */}
      <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
        <CardHeader>
          <CardTitle className="text-blue-800 dark:text-blue-200">
            🧪 Testing Instructions
          </CardTitle>
        </CardHeader>
        <CardContent className="text-blue-700 dark:text-blue-300">
          <ol className="space-y-2 text-sm">
            <li>1. <strong>Start a conversation:</strong> Go to the main chat page and send a message</li>
            <li>2. <strong>Look for share icon:</strong> Check the header for the share icon next to settings</li>
            <li>3. <strong>Click share icon:</strong> Should open the share dialog</li>
            <li>4. <strong>Generate link:</strong> Click "Generate Link" to create shareable URL</li>
            <li>5. <strong>Copy and test:</strong> Copy the link and open in new tab/incognito</li>
            <li>6. <strong>Test forking:</strong> Try forking the shared conversation</li>
          </ol>
        </CardContent>
      </Card>

      {/* Implementation Details */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            💻 Implementation Details
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="space-y-3 text-sm">
            <div>
              <strong>Files Modified:</strong>
              <ul className="mt-1 ml-4 space-y-1">
                <li>• <code>components/app-header.tsx</code> - Added share button</li>
                <li>• <code>components/share-chat-button.tsx</code> - New component</li>
              </ul>
            </div>
            <div>
              <strong>Features:</strong>
              <ul className="mt-1 ml-4 space-y-1">
                <li>• Disabled state when not in active chat</li>
                <li>• Loading states during link generation</li>
                <li>• Copy to clipboard functionality</li>
                <li>• Preview and fork options</li>
                <li>• Privacy notices and warnings</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
