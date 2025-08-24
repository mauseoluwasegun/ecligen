import { ChatWithErrorBoundary } from "@/components/chat-with-error-boundary";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";
import { UIMessage } from "ai";
import { fetchQuery } from "convex/nextjs";
import { redirect } from "next/navigation";


type ChatIdProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ChatId({ params }: ChatIdProps) {
  try {
    const user = await convexAuthNextjsToken();
    if (!user) {
      redirect("/signin");
      return;
    }

    const { id } = await params;

    // Validate the chat ID format
    if (!id || typeof id !== 'string') {
      console.error("Invalid chat ID:", id);
      redirect("/");
      return;
    }

    let result;
    try {
      result = await fetchQuery(
        api.message.getMessages,
        {
          chatId: id as Id<"chat">,
        },
        {
          token: user,
        }
      );
    } catch (fetchError) {
      console.error("Failed to fetch messages:", fetchError);
      // If fetch fails, redirect to home page
      redirect("/");
      return;
    }

    const { success, data: messages } = result;

    if (!success) {
      console.error("Failed to get messages:", result);
      redirect("/");
      return;
    }

    // Handle case where messages is undefined or null
    const initialMessages = messages?.map(
      (message) => {
        try {
          return {
            id: message.id,
            role: message.role,
            content: message.content,
            parts: message.parts ? JSON.parse(message.parts) : [],
            experimental_attachments: message.attachments,
            createdAt: new Date(message._creationTime),
            // Add the generating model information
            generatedByModel: message.generatedByModel,
          } as UIMessage & { generatedByModel?: string };
        } catch (parseError) {
          console.error("Error parsing message:", message, parseError);
          // Return a fallback message structure
          return {
            id: message.id,
            role: message.role,
            content: message.content,
            parts: [],
            experimental_attachments: message.attachments,
            createdAt: new Date(message._creationTime),
            generatedByModel: message.generatedByModel,
          } as UIMessage & { generatedByModel?: string };
        }
      }
    ) || [];

    console.log("Initial messages:", initialMessages);

    return (
      <ChatWithErrorBoundary
        chatId={id}
        initialMessages={initialMessages}
      />
    );
  } catch (error) {
    console.error("Unexpected error in ChatId component:", error);
    // Fallback: redirect to home page
    redirect("/");
    return;
  }
}
