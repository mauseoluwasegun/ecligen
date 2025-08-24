"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { UIMessage } from "ai";
import { ChatWithErrorBoundary } from "@/components/chat-with-error-boundary";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar/app-sidebar";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { 
  IconShare, 
  IconGitBranch, 
  IconEye,
  IconLock,
  IconUser,
  IconAlertCircle,
  IconExternalLink
} from "@tabler/icons-react";
import { toast } from "sonner";
import Link from "next/link";

interface SharedChatLayoutProps {
  shareId: string;
  initialMessages: (UIMessage & { generatedByModel?: string })[];
  chatTitle: string;
  isAuthenticated: boolean;
}

export function SharedChatLayout({ 
  shareId, 
  initialMessages, 
  chatTitle, 
  isAuthenticated 
}: SharedChatLayoutProps) {
  const router = useRouter();
  const [showForkDialog, setShowForkDialog] = useState(false);
  const [isForking, setIsForking] = useState(false);
  
  const forkSharedChat = useMutation(api.chat.forkSharedChat);

  const handleForkChat = async () => {
    if (!isAuthenticated) {
      setShowForkDialog(true);
      return;
    }

    setIsForking(true);
    try {
      const { success, data } = await forkSharedChat({ shareId });
      if (success && data?.chatId) {
        toast.success("Conversation forked successfully!");
        router.push(`/chat/${data.chatId}`);
      } else {
        throw new Error("Failed to fork conversation");
      }
    } catch (error) {
      toast.error("Failed to fork conversation. Please try again.");
      console.error("Error forking chat:", error);
    } finally {
      setIsForking(false);
    }
  };

  const handleSignInToFork = () => {
    // Store the current share URL to redirect back after sign in
    sessionStorage.setItem('redirectAfterAuth', window.location.href);
    router.push('/signin');
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        
        {/* Shared Chat Banner */}
        <div className="border-b bg-muted/30 px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="flex items-center gap-1">
                <IconShare className="h-3 w-3" />
                Shared Conversation
              </Badge>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <IconEye className="h-4 w-4" />
                <span>Viewing: {chatTitle}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                onClick={handleForkChat}
                disabled={isForking}
                size="sm"
                className="flex items-center gap-2"
              >
                <IconGitBranch className="h-4 w-4" />
                {isForking ? "Forking..." : "Fork & Continue"}
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Content */}
        <ChatWithErrorBoundary
          initialMessages={initialMessages}
          sharedChat={true}
          key={`shared-${shareId}`}
        />

        {/* Authentication Required Dialog */}
        <Dialog open={showForkDialog} onOpenChange={setShowForkDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <IconLock className="h-5 w-5 text-amber-600" />
                Authentication Required
              </DialogTitle>
              <DialogDescription>
                You need to sign in to fork this conversation and continue chatting.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* What is forking explanation */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <IconGitBranch className="h-4 w-4" />
                    What is forking?
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground">
                    Forking creates a copy of this conversation in your account, allowing you to continue 
                    the discussion with new messages while preserving the original shared thread.
                  </p>
                </CardContent>
              </Card>

              {/* Benefits of signing in */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium">After signing in, you can:</h4>
                <div className="grid gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <IconGitBranch className="h-4 w-4 text-green-600" />
                    <span>Fork and continue this conversation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <IconUser className="h-4 w-4 text-green-600" />
                    <span>Save conversations to your account</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <IconShare className="h-4 w-4 text-green-600" />
                    <span>Create your own shareable links</span>
                  </div>
                </div>
              </div>

              {/* Privacy notice */}
              <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <IconAlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-blue-800 dark:text-blue-200">Privacy Notice</p>
                  <p className="text-blue-700 dark:text-blue-300 mt-1">
                    Your forked conversation will be private to your account. The original shared conversation remains unchanged.
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={handleSignInToFork}
                  className="flex-1"
                >
                  <IconUser className="h-4 w-4 mr-2" />
                  Sign In to Fork
                </Button>
                <Button
                  onClick={() => setShowForkDialog(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Continue Viewing
                </Button>
              </div>

              {/* Sign up link */}
              <div className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link 
                  href="/signup" 
                  className="text-primary hover:underline"
                  onClick={() => {
                    sessionStorage.setItem('redirectAfterAuth', window.location.href);
                  }}
                >
                  Sign up for free
                </Link>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </SidebarInset>
    </SidebarProvider>
  );
}
