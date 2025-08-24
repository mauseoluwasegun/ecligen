"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { CopyButton } from "@/components/copy-button";
import { buttonVariants } from "@/components/copy-button";
import { cn } from "@/lib/utils";
import { 
  IconShare, 
  IconLoader2, 
  IconExternalLink,
  IconCopy,
  IconCheck,
  IconAlertCircle
} from "@tabler/icons-react";
import { toast } from "sonner";

export function ShareChatButton() {
  const params = useParams<{ id: string }>();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [shareLink, setShareLink] = useState("Generate the link");
  const [isGenerating, setIsGenerating] = useState(false);
  const [linkGenerated, setLinkGenerated] = useState(false);
  
  const createShareChat = useMutation(api.chat.createShareChat);
  
  const chatId = params?.id;
  const isInChat = !!chatId;

  const handleShareChat = async () => {
    if (!chatId) {
      toast.error("No active chat to share");
      return;
    }

    setIsGenerating(true);
    try {
      const { success, data } = await createShareChat({ chatId });
      if (!success || !data?.shareId) {
        throw new Error("Failed to create share link");
      }
      const generatedLink = `${window.location.origin}/share/${data.shareId}`;
      setShareLink(generatedLink);
      setLinkGenerated(true);
      toast.success("Share link generated successfully!");
    } catch (error) {
      toast.error("Failed to create share link. Please try again.");
      console.error("Error creating share link:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpenDialog = () => {
    if (!isInChat) {
      toast.error("Start a conversation first to share it");
      return;
    }
    setIsDialogOpen(true);
    // Reset state when opening dialog
    setShareLink("Generate the link");
    setLinkGenerated(false);
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleOpenDialog}
        className={cn(
          buttonVariants({
            variant: "ghost",
            size: "icon",
          }),
          "size-7",
          !isInChat && "opacity-50"
        )}
        disabled={!isInChat}
        title={isInChat ? "Share this conversation" : "Start a conversation to share"}
      >
        <IconShare className="h-4 w-4" />
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <IconShare className="h-5 w-5" />
              Share Conversation
            </DialogTitle>
            <DialogDescription>
              Create a shareable link for this conversation. Others can view and fork it.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Share Link Section */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Shareable Link</label>
                {!linkGenerated && (
                  <Button
                    onClick={handleShareChat}
                    disabled={isGenerating}
                    size="sm"
                    className="h-8"
                  >
                    {isGenerating ? (
                      <>
                        <IconLoader2 className="h-3 w-3 animate-spin mr-1" />
                        Generating...
                      </>
                    ) : (
                      "Generate Link"
                    )}
                  </Button>
                )}
              </div>
              
              <div className="relative">
                <Input 
                  type="text" 
                  className="pr-10" 
                  readOnly 
                  value={shareLink}
                  placeholder="Click 'Generate Link' to create a shareable URL"
                />
                {linkGenerated && shareLink !== "Generate the link" && (
                  <CopyButton
                    className="absolute top-1/2 right-1 h-8 w-8 -translate-y-1/2"
                    content={shareLink}
                  />
                )}
              </div>
            </div>

            {/* Features Section */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium">What others can do:</h4>
              <div className="grid gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>View the entire conversation</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Fork the conversation to continue chatting</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Copy messages and responses</span>
                </div>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950 rounded-lg">
              <IconAlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-amber-800 dark:text-amber-200">Privacy Notice</p>
                <p className="text-amber-700 dark:text-amber-300 mt-1">
                  Only messages up to the point of sharing will be included. New messages added after sharing won't be visible to others.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            {linkGenerated && shareLink !== "Generate the link" && (
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => {
                    window.open(shareLink, '_blank');
                  }}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  <IconExternalLink className="h-4 w-4 mr-1" />
                  Preview
                </Button>
                <Button
                  onClick={() => {
                    navigator.clipboard.writeText(shareLink);
                    toast.success("Link copied to clipboard!");
                  }}
                  size="sm"
                  className="flex-1"
                >
                  <IconCopy className="h-4 w-4 mr-1" />
                  Copy Link
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
