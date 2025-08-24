"use client";

import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { MessageAction, MessageActions } from "@/components/ui/message";
import { UIMessage } from "ai";
import { IconEdit } from "@tabler/icons-react";
import React from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type UserMessageActionsProps = {
  message: UIMessage;
  onMessageUpdate?: (messageId: string, newContent: string) => void;
};

export function UserMessageActions({
  message,
  onMessageUpdate,
}: UserMessageActionsProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
  const [editedContent, setEditedContent] = React.useState(message.content);
  const [isUpdating, setIsUpdating] = React.useState(false);
  const updateMessage = useMutation(api.message.updateMessage);

  const handleEditMessage = async () => {
    if (!editedContent.trim()) {
      toast.error("Message content cannot be empty");
      return;
    }

    if (editedContent.trim() === message.content.trim()) {
      setIsEditDialogOpen(false);
      return;
    }

    setIsUpdating(true);
    try {
      const result = await updateMessage({
        messageId: message.id,
        content: editedContent.trim(),
      });

      if (result.success) {
        toast.success("Message updated successfully");
        onMessageUpdate?.(message.id, editedContent.trim());
        setIsEditDialogOpen(false);
      } else {
        toast.error(result.message || "Failed to update message");
      }
    } catch (error) {
      console.error("Error updating message:", error);
      toast.error("An error occurred while updating the message");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedContent(message.content);
    setIsEditDialogOpen(false);
  };

  const handleOpenEdit = () => {
    setEditedContent(message.content);
    setIsEditDialogOpen(true);
  };

  return (
    <MessageActions>
      <MessageAction tooltip="Copy message">
        <CopyButton content={message.content} />
      </MessageAction>
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogTrigger asChild>
          <MessageAction tooltip="Edit message">
            <Button
              onClick={handleOpenEdit}
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
            >
              <IconEdit className="h-4 w-4" />
            </Button>
          </MessageAction>
        </DialogTrigger>
        
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Edit Message</DialogTitle>
            <DialogDescription>
              Make changes to your message. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="message-content">Message</Label>
              <Textarea
                id="message-content"
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                placeholder="Enter your message..."
                className="min-h-[100px] resize-none"
                disabled={isUpdating}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelEdit}
              disabled={isUpdating}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleEditMessage}
              disabled={isUpdating || !editedContent.trim()}
            >
              {isUpdating ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MessageActions>
  );
}
