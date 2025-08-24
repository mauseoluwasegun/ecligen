"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  IconShare, 
  IconGitBranch, 
  IconEye,
  IconLock,
  IconUser,
  IconAlertCircle,
  IconExternalLink,
  IconLayoutSidebar,
  IconSettings,
  IconCheck
} from "@tabler/icons-react";

export default function TestSharedLayoutPage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🔗 Shared Chat Layout Test</h1>
        <p className="text-muted-foreground">
          Testing the new shared thread layout with complete main chat structure and authentication-required forking
        </p>
      </div>

      {/* Feature Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconShare className="h-5 w-5 text-blue-600" />
            Enhanced Shared Chat Experience
          </CardTitle>
          <CardDescription>
            Shared threads now render within the complete main chat layout with authentication-required forking
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✅ New Features</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Complete main chat layout (header, sidebar, logo)</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Authentication required for forking</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Shared chat banner with fork button</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Sign-in dialog for unauthenticated users</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">🔒 Security Features</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconLock className="h-4 w-4 text-blue-600" />
                  <span>Fork button requires authentication</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconUser className="h-4 w-4 text-blue-600" />
                  <span>Redirect to sign-in for unauthenticated users</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconAlertCircle className="h-4 w-4 text-blue-600" />
                  <span>Cannot fork your own shared chats</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconGitBranch className="h-4 w-4 text-blue-600" />
                  <span>Forked chats marked as branched</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Layout Structure */}
      <Card>
        <CardHeader>
          <CardTitle>🏗️ Complete Layout Structure</CardTitle>
          <CardDescription>Shared threads now include all main chat layout components</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg p-4 bg-muted/50">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-center justify-between p-2 border rounded bg-background">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconLayoutSidebar className="h-3 w-3" />
                    Sidebar
                  </Badge>
                  <span className="text-sm text-muted-foreground">Incligen Logo</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconShare className="h-3 w-3" />
                    Share
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconSettings className="h-3 w-3" />
                    Settings
                  </Badge>
                </div>
              </div>
              
              {/* Shared Chat Banner */}
              <div className="flex items-center justify-between p-2 border rounded bg-blue-50 dark:bg-blue-950">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconShare className="h-3 w-3" />
                    Shared Conversation
                  </Badge>
                  <span className="text-sm text-muted-foreground">Viewing: Chat Title</span>
                </div>
                <Button size="sm" className="flex items-center gap-1">
                  <IconGitBranch className="h-3 w-3" />
                  Fork & Continue
                </Button>
              </div>
              
              {/* Chat Content */}
              <div className="p-4 border rounded bg-background">
                <p className="text-sm text-muted-foreground text-center">
                  Chat messages and conversation content...
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Authentication Flow */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconLock className="h-5 w-5 text-amber-600" />
            Authentication-Required Forking
          </CardTitle>
          <CardDescription>How the fork authentication process works</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-blue-600">1</span>
              </div>
              <div>
                <h4 className="font-medium">User Clicks Fork Button</h4>
                <p className="text-sm text-muted-foreground">
                  Fork button is always visible in the shared chat banner
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-amber-600">2</span>
              </div>
              <div>
                <h4 className="font-medium">Authentication Check</h4>
                <p className="text-sm text-muted-foreground">
                  System checks if user is authenticated before proceeding
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-red-600">3a</span>
              </div>
              <div>
                <h4 className="font-medium">Unauthenticated: Show Dialog</h4>
                <p className="text-sm text-muted-foreground">
                  Display authentication required dialog with sign-in options
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-green-600">3b</span>
              </div>
              <div>
                <h4 className="font-medium">Authenticated: Fork Chat</h4>
                <p className="text-sm text-muted-foreground">
                  Create forked conversation and redirect to new chat
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Details */}
      <Card>
        <CardHeader>
          <CardTitle>⚙️ Technical Implementation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">📁 Files Modified</h4>
              <ul className="space-y-1 text-sm">
                <li>• <code>app/share/[id]/page.tsx</code> - Updated to use SharedChatLayout</li>
                <li>• <code>components/shared-chat-layout.tsx</code> - New layout component</li>
                <li>• <code>convex/chat.ts</code> - Added forkSharedChat mutation</li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">🔧 Key Features</h4>
              <ul className="space-y-1 text-sm">
                <li>• Complete SidebarProvider layout</li>
                <li>• AppSidebar with logo and navigation</li>
                <li>• AppHeader with all existing functionality</li>
                <li>• Shared chat banner with fork button</li>
                <li>• Authentication dialog for forking</li>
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
            <li>1. <strong>Create a share link:</strong> Go to an existing chat and use the share feature</li>
            <li>2. <strong>Open shared link:</strong> Visit the generated share URL</li>
            <li>3. <strong>Verify layout:</strong> Check that header, sidebar, and logo are all present</li>
            <li>4. <strong>Test fork button:</strong> Click "Fork & Continue" in the banner</li>
            <li>5. <strong>Authentication flow:</strong> If not signed in, verify dialog appears</li>
            <li>6. <strong>Sign in and fork:</strong> Complete authentication and test forking</li>
            <li>7. <strong>Verify forked chat:</strong> Check that forked chat opens in new conversation</li>
          </ol>
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            ✨ User Experience Benefits
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="space-y-3 text-sm">
            <div>
              <strong>Consistent Experience:</strong> Shared threads now look and feel exactly like regular chats
            </div>
            <div>
              <strong>Full Navigation:</strong> Users can access sidebar, settings, and all app features
            </div>
            <div>
              <strong>Secure Forking:</strong> Authentication requirement prevents unauthorized forking
            </div>
            <div>
              <strong>Clear Visual Cues:</strong> Shared chat banner clearly indicates viewing mode
            </div>
            <div>
              <strong>Seamless Workflow:</strong> Easy transition from viewing to forking and continuing
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
