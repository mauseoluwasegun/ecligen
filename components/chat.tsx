"use client";

import {
  ChatContainerContent,
  ChatContainerRoot,
  ChatContainerScrollAnchor,
} from "@/components/ui/chat-container";
import { Message, MessageContent } from "@/components/ui/message";
import { Markdown } from "@/components/ui/markdown";
import { ScrollButton } from "@/components/ui/scroll-button";
import { PromptInput } from "@/components/prompt-input/prompt-input";
import { AssistantMessageActions } from "@/components/assistant-message-actions";
import { UserMessageActions } from "@/components/user-message-actions";
import {
  Reasoning,
  ReasoningContent,
  ReasoningResponse,
  ReasoningTrigger,
} from "@/components/ui/reasoning";
import { useChat } from "@ai-sdk/react";
import React from "react";
import { ImageGenModelId, ModelId } from "@/config/models";
import { useConfigStore } from "@/store/use-config";
import { getImageGenModelConfig, getModelConfig } from "@/lib/models";
import { SearchResults, extractSearchResults } from "@/components/search-results";
import { WebSearchThinkingMessage, ImageGenThinkingMessage, ToolThinkingMessage } from "@/components/thinking-message";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Attachment, UIMessage, Message as AIMessage } from "ai";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import Link from "next/link";
import { IconPaperclip } from "@tabler/icons-react";
import { useAutoResume } from "@/hooks/use-auto-resume";
import { Greeting } from "@/components/greeting";
import { useChatFont } from "@/hooks/use-chat-font";
import ErrorBoundary from "@/components/ui/error-boundary";

// Generate UUID for message IDs
function generateUUID() {
  return crypto.randomUUID();
}

type ChatProps = {
  chatId?: string;
  initialMessages?: (UIMessage & { generatedByModel?: string })[];
  sharedChat?: boolean;
};

export type ToolsEnabled = {
  search: boolean;
  generateImage: boolean;
  memory: boolean;
};

export type BodyRequest = {
  messages: UIMessage[];
  search: boolean;
  generateImage: boolean;
  memory: boolean;
  model: ModelId;
  imageGenModel: ImageGenModelId;
  apiKey?: string;
  chatId: string;
  toolsApiKey?: {
    runware?: string;
  };
  message: UIMessage;
};

export function Chat({ chatId, initialMessages, sharedChat }: ChatProps) {
  const [id, setId] = React.useState(chatId);
  const isNewChat = !chatId && !id;
  const [toolsEnabled, setToolsEnabled] = React.useState<ToolsEnabled>({
    search: true, // Enable by default - users can disable if needed
    generateImage: false,
    memory: false,
  });

  // Helper function to enable only one tool at a time
  const enableSingleTool = (toolName: keyof ToolsEnabled) => {
    setToolsEnabled({
      search: toolName === 'search',
      generateImage: toolName === 'generateImage',
      memory: toolName === 'memory',
    });
  };
  const [isLoading, setIsLoading] = React.useState<string | null>(null);
  const [hasStartedTyping, setHasStartedTyping] = React.useState(false);
  const chatFontClass = useChatFont(); // Apply selected font to entire chat

  // Track the model used for the current generation
  const [currentGeneratingModel, setCurrentGeneratingModel] = React.useState<ModelId | null>(null);
  const generateUploadUrls = useMutation(api.attachments.generateUploadUrls);
  const getStorageUrl = useMutation(api.attachments.getStorageUrl);

  const { selectedModel: model, selectedImageGenModel: imageGenModel } =
    useConfigStore();

  const apiKey = useConfigStore((state) =>
    state.getKey(getModelConfig(model).provider)
  );
  const runwareApiKey = useConfigStore((state) =>
    state.getKey(getImageGenModelConfig(imageGenModel).provider)
  );

  // Error handler for useChat hook
  const handleUseChatError = React.useCallback((error: Error) => {
    console.error("Chat error:", error);
    toast.error(
      error.message || "An error occurred while processing your request."
    );
    setIsLoading(null);
  }, [setIsLoading]);

  // Use a ref to store the finish handler to avoid circular dependency
  const finishHandlerRef = React.useRef<((message: any) => void) | null>(null);

  const {
    messages,
    append,
    status,
    setMessages,
    error,
    experimental_resume,
    data,
  } = useChat({
    id: chatId || id,
    api: "/api/v1/chat",
    experimental_throttle: 50,
    sendExtraMessageFields: true,
    generateId: generateUUID,
    experimental_prepareRequestBody(body) {
      const finalChatId =
        (body.requestBody as { chatId?: string })?.chatId || id;
      return {
        id: body.id,
        search: toolsEnabled.search,
        generateImage: toolsEnabled.generateImage,
        memory: toolsEnabled.memory,
        model,
        apiKey,
        message: body.messages.at(-1),
        messages: body.messages,
        chatId: finalChatId,
        toolsApiKey: {
          runware: runwareApiKey,
        },
        imageGenModel,
      } as BodyRequest;
    },
    initialMessages: initialMessages ?? undefined,
    onError: handleUseChatError,
    onFinish: (message) => finishHandlerRef.current?.(message),
  });

  const handleCreateNewChat = useMutation(api.chat.createChat);

  // Finish handler for useChat hook - defined after useChat to access setMessages
  const handleUseChatFinish = React.useCallback((message: any) => {
    try {
      // Update the message with the generating model information in real-time
      const generatingModel = currentGeneratingModel || model;
      setMessages((prevMessages) => {
        if (!prevMessages || !Array.isArray(prevMessages)) {
          console.warn('Invalid prevMessages in onFinish:', prevMessages);
          return prevMessages;
        }

        return prevMessages.map((msg) =>
          msg && msg.id === message.id && msg.role === "assistant"
            ? { ...msg, generatedByModel: generatingModel } as UIMessage & { generatedByModel?: string }
            : msg
        );
      });
      // Clear the current generating model
      setCurrentGeneratingModel(null);
    } catch (error) {
      console.error('Error in onFinish callback:', error);
      // Ensure we still clear the generating model even on error
      setCurrentGeneratingModel(null);
    }
  }, [currentGeneratingModel, model, setMessages, setCurrentGeneratingModel]);

  // Update the ref with the current handler
  React.useEffect(() => {
    finishHandlerRef.current = handleUseChatFinish;
  }, [handleUseChatFinish]);

  // Handle message updates for edited user messages
  const handleMessageUpdate = (messageId: string, newContent: string) => {
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.id === messageId ? { ...msg, content: newContent } : msg
      )
    );
  };

  // Enable auto-resume functionality only for existing chats
  useAutoResume({
    autoResume: !!chatId, // Only enable for existing chats with an ID
    initialMessages: (initialMessages || []) as AIMessage[],
    experimental_resume,
    data,
    setMessages,
  });

  // Clear generating model when status changes to not streaming (backup cleanup)
  React.useEffect(() => {
    try {
      if (status !== "streaming" && currentGeneratingModel) {
        // Small delay to ensure onFinish has been called
        const timer = setTimeout(() => {
          setCurrentGeneratingModel(null);
        }, 100);
        return () => clearTimeout(timer);
      }
    } catch (error) {
      console.error('Error in status effect:', error);
    }
  }, [status, currentGeneratingModel]);



  // Global error handler for DOM errors
  React.useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (event.error && event.error.message) {
        const errorMessage = event.error.message.toLowerCase();
        if (errorMessage.includes('parentnode') ||
            errorMessage.includes('cannot read properties of null') ||
            errorMessage.includes('dom manipulation')) {
          console.error('DOM manipulation error caught:', event.error);
          event.preventDefault();
          // Try to recover by clearing any pending state
          setCurrentGeneratingModel(null);
          // Force a small delay to let DOM settle
          setTimeout(() => {
            // Trigger a re-render if needed
            if (messages.length > 0) {
              console.log('Attempting to recover from DOM error');
            }
          }, 100);
        }
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (event.reason && event.reason.message) {
        const errorMessage = event.reason.message.toLowerCase();
        if (errorMessage.includes('parentnode') ||
            errorMessage.includes('cannot read properties of null') ||
            errorMessage.includes('dom manipulation')) {
          console.error('DOM manipulation promise rejection caught:', event.reason);
          event.preventDefault();
          setCurrentGeneratingModel(null);
        }
      }
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  const handleOnSubmit = async (
    prompt: string,
    files?: File[],
    handleRemoveAllFiles?: () => void
  ) => {
    // Hide greeting immediately when send button is clicked
    setHasStartedTyping(true);

    let generatedId = id;

    // Create chat first if needed, but don't show loading for this
    if (isNewChat && !chatId && !id) {
      try {
        const { success, data: newChatId } = await handleCreateNewChat({
          title: prompt.trim().slice(0, 40) || "New Chat",
          ...(initialMessages &&
            initialMessages.length > 0 && {
              initialMessages: initialMessages.map((msg) => ({
                content: msg.content,
                role: msg.role as "user" | "assistant",
                parts: JSON.stringify(msg.parts || []),
                id: msg.id,
              })),
            }),
        });
        if (success) {
          generatedId = newChatId as Id<"chat">;
          setId(newChatId);
          // Update URL without triggering route change or component re-render
          window.history.replaceState({}, "", `/chat/${newChatId}`);
        }

        console.log("Appending message:", prompt);
      } catch (error) {
        toast.error("Failed to create new chat. Please try again.");
        console.error("Error creating new chat:", error);
        return; // Exit early on error
      }
    }

    const attachments: Attachment[] = [];

    if (files && files.length > 0) {
      try {
        const urls = await generateUploadUrls({ count: files.length });
        if (!urls.success || !urls.data || !urls.data.urls) {
          throw new Error(urls.message || "Failed to generate upload URLs");
        }
        const uploadUrls = urls.data.urls;
        for (const [index, file] of files.entries()) {
          const response = await fetch(uploadUrls[index], {
            method: "POST",
            headers: { "Content-Type": file.type }, // e.g. application/pdf
            body: file, // a Blob or ArrayBuffer
          });
          if (!response.ok) {
            throw new Error(
              `Failed to upload file: ${file.name}. Status: ${response.status}`
            );
          }
          const { storageId } = await response.json();

          const { success, data } = await getStorageUrl({
            storageId: storageId as Id<"_storage">,
          });

          if (!success || !data || !data.url) {
            throw new Error("Failed to get storage URL for uploaded file");
          }
          attachments.push({
            contentType: file.type,
            name: file.name,
            url: data.url,
          });
        }
        if (handleRemoveAllFiles) {
          handleRemoveAllFiles();
        }
      } catch (error) {
        console.error("Error generating upload URLs:", error);
        toast.error("An error occurred while preparing to upload your files.");
        return; // Exit early on error
      }
    }

    try {
      // Track the model being used for this generation
      setCurrentGeneratingModel(model);

      // Use append directly - it will handle adding the message to the UI
      await append(
        {
          role: "user",
          content: prompt.trim(),
          experimental_attachments: attachments,
        },
        { body: { chatId: generatedId } }
      );
    } catch (error) {
      console.error("Error appending message:", error);

      // More specific error handling
      let errorMessage = "An error occurred while sending your message.";
      if (error instanceof Error) {
        if (error.message.includes("API key")) {
          errorMessage = "API key is missing or invalid. Please check your configuration.";
        } else if (error.message.includes("Model not found")) {
          errorMessage = "The selected model is not available. Please try a different model.";
        } else if (error.message.includes("Unauthorized")) {
          errorMessage = "Authentication failed. Please refresh the page and try again.";
        } else if (error.message.includes("Network connection error") ||
                   error.message.includes("AggregateError") ||
                   error.message.includes("internalConnectMultiple") ||
                   error.message.includes("ECONNREFUSED") ||
                   error.message.includes("fetch")) {
          errorMessage = "Network connection error. Please check your internet connection and try again.";
        } else {
          errorMessage = error.message;
        }
      }

      toast.error(errorMessage);
      // Clear the generating model on error
      setCurrentGeneratingModel(null);
    }
  };

  // Error handler for the error boundary
  const handleChatError = React.useCallback((error: Error, errorInfo: React.ErrorInfo) => {
    console.error('Chat component error:', error, errorInfo);
  }, []);

  return (
    <ErrorBoundary
      onError={handleChatError}
    >
      <div className="h-svh relative">
        <ChatContainerRoot className={`w-full h-full flex flex-1 flex-col ${chatFontClass}`}>
          <ChatContainerContent className="p-4 relative space-y-6 pt-24 pb-40 w-full max-w-3xl mx-auto">
            {messages && Array.isArray(messages) ? messages.map((message, index) => {
              // Defensive check for message validity
              if (!message || !message.id || !message.role) {
                console.warn('Invalid message at index', index, message);
                return null;
              }

              const isAssistant = message.role === "assistant";

              const toolInvoked = message.parts.find(
                (part) => part.type === "tool-invocation"
              );

              console.log(message);

              return (
                <Message
                  key={message.id + message.role}
                  className={
                    message.role === "user" ? "justify-end" : "justify-center"
                  }
                >
                  {isAssistant ? (
                    <div className={`prose prose-neutral w-full !max-w-none dark:prose-invert text-foreground overflow-hidden ${chatFontClass} ml-2.5`}>
                      {message.parts.filter((part) => part.type === "reasoning")
                        .length > 0 && (
                        <Reasoning>
                          <ReasoningTrigger>Show reasoning</ReasoningTrigger>
                          <ReasoningContent className="ml-2 border-l-2 px-2">
                            {message.parts
                              .filter((part) => part.type === "reasoning")
                              .map((part, index) => (
                                <ReasoningResponse
                                  key={index}
                                  text={part.reasoning}
                                />
                              ))}
                          </ReasoningContent>
                        </Reasoning>
                      )}
                      {(() => {
                        const imageResults = message.parts
                          .filter(
                            (part) =>
                              part.type === "tool-invocation" &&
                              part.toolInvocation?.toolName ===
                                "generateImage" &&
                              part.toolInvocation.state === "result"
                          )
                          .flatMap((part) =>
                            part.type === "tool-invocation" &&
                            // @ts-expect-error
                            part.toolInvocation.result.imagesUrls
                              ? Array.isArray(
                                  // @ts-expect-error
                                  part.toolInvocation.result.imagesUrls
                                )
                                ? // @ts-expect-error
                                  part.toolInvocation.result.imagesUrls
                                : // @ts-expect-error
                                  [part.toolInvocation.result.imagesUrls]
                              : []
                          );

                        // Extract search results from tool invocations
                        const searchResults = message.parts
                          .filter(
                            (part) =>
                              part.type === "tool-invocation" &&
                              part.toolInvocation?.toolName === "webSearch" &&
                              part.toolInvocation.state === "result"
                          )
                          .flatMap((part) => {
                            const results = extractSearchResults(part.toolInvocation);
                            return results || [];
                          });

                        return imageResults.length > 0 ? (
                          <div className="w-full space-y-4">
                            <PreviewImages images={imageResults} />
                            {searchResults.length > 0 && (
                              <SearchResults
                                results={searchResults}
                                searchType="exa"
                              />
                            )}
                            {message.content && (
                              <Markdown>{message.content}</Markdown>
                            )}
                          </div>
                        ) : searchResults.length > 0 ? (
                          <div className="w-full space-y-4">
                            <SearchResults
                              results={searchResults}
                              searchType="exa"
                            />
                            {message.content && (
                              <Markdown>{message.content}</Markdown>
                            )}
                          </div>
                        ) : (
                          <>
                            {status === "streaming" &&
                            toolInvoked?.toolInvocation.state === "call" ? (
                              toolInvoked?.toolInvocation?.toolName === "webSearch" ? (
                                <WebSearchThinkingMessage />
                              ) : toolInvoked?.toolInvocation?.toolName === "generateImage" ? (
                                <ImageGenThinkingMessage />
                              ) : (
                                <ToolThinkingMessage toolName={toolInvoked?.toolInvocation?.toolName} />
                              )
                            ) : (
                              <Markdown>
                                {status === "streaming" &&
                                  message.content === "" &&
                                  !message.parts
                                    .flatMap((part) => part.type)
                                    .includes("reasoning")
                                  ? "Loading..."
                                  : message.content}
                              </Markdown>
                            )}
                          </>
                        );
                      })()}
                      {(index === messages.length - 1
                        ? status !== "streaming"
                        : true) && (
                        <AssistantMessageActions
                          message={message}
                          messages={messages}
                          setMessages={setMessages}
                          append={append}
                          chatId={id as Id<"chat">}
                          setIsLoading={setIsLoading}
                          model={model}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-end gap-6">
                      {message?.experimental_attachments?.map(
                        (attachment, index) =>
                          attachment.contentType?.startsWith("image/") ? (
                            <img
                              key={`${message.id}-${index}`}
                              src={attachment.url}
                              width={300}
                              height={300}
                              alt={attachment.name ?? `attachment-${index}`}
                              className="rounded-xl"
                            />
                          ) : (
                            <div
                              key={`${message.id}-${index}`}
                              className="flex items-center gap-2 p-3 border border-border bg-muted/40 rounded-xl"
                            >
                              <IconPaperclip className="size-4" />
                              <span className="max-w-[220px] truncate">
                                {attachment.name}
                              </span>
                            </div>
                          )
                      )}
                      <div className="flex flex-col items-end gap-2">
                        <MessageContent className="bg-muted w-fit text-foreground px-4">
                          {message.content}
                        </MessageContent>
                        {!sharedChat && (
                          <UserMessageActions
                            message={message}
                            onMessageUpdate={handleMessageUpdate}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </Message>
              );
            }).filter(Boolean) : null}
            {isLoading && status !== "streaming" ? (
              <Message className={`prose my-[1.25em] prose-neutral max-w-max dark:prose-invert text-foreground overflow-hidden ${chatFontClass}`}>
                {isLoading}
              </Message>
            ) : null}
            {error && (
              <Message>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                        Error occurred
                      </h3>
                      <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                        <Markdown>
                          {error.message ||
                            "An error occurred while processing your request. Please try refreshing the page or check your API configuration."}
                        </Markdown>
                      </div>
                    </div>
                  </div>
                </div>
              </Message>
            )}
            <ChatContainerScrollAnchor />
          </ChatContainerContent>
          <div className="absolute w-fit max-w-2xl mx-auto inset-x-0 h-fit bottom-40">
            <ScrollButton className="shadow-sm" />
          </div>
        </ChatContainerRoot>
        <div className={`absolute inset-x-0 mx-auto px-4 ${
          isNewChat && messages.length === 0 && !hasStartedTyping
            ? "max-w-2xl top-1/2 -translate-y-1/2 pb-0"
            : "max-w-3xl bottom-0 pb-3 md:pb-4"
        }`}>
          {/* Show greeting only for new chats with no messages and user hasn't started typing */}
          {isNewChat && messages.length === 0 && !hasStartedTyping && (
            <Greeting />
          )}
          {sharedChat && (
            <p className="text-center text-sm mb-1">
              After you send a message, it will be visible to you only.
            </p>
          )}
          <PromptInput
            isLoading={status === "streaming"}
            onSubmit={handleOnSubmit}
            toolsEnabled={toolsEnabled}
            setToolsEnabled={setToolsEnabled}
            onFocus={() => setHasStartedTyping(true)}
            isInChatConversation={!(isNewChat && messages.length === 0 && !hasStartedTyping)}
          />
        </div>
      </div>
    </ErrorBoundary>
  );
}

function PreviewImages({ images }: { images: string[] }) {
  const handleDownload = async (src: string, index: number) => {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `generated-image-${index + 1}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="w-full relative flex flex-wrap gap-4">
      {images.map((src, index) => (
        <div className="relative aspect-square lg:w-1/2" key={index}>
          <img
            src={src}
            alt={`Generated image ${index}`}
            className="aspect-square relative"
          />

          <div className="flex items-center gap-2">
            <Link
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(src, '_blank', 'noopener,noreferrer');
              }}
            >
              View Full
            </Link>

            <button
              onClick={() => handleDownload(src, index)}
              className="underline text-sm cursor-pointer"
            >
              Download
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
