"use client";

import React from "react";
import { Chat } from "@/components/chat";
import ErrorBoundary from "@/components/ui/error-boundary";
import { UIMessage } from "ai";
import { Id } from "@/convex/_generated/dataModel";

// Error fallback component
function ChatErrorFallback({ error, resetError }: { error?: Error; resetError: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-red-600 mb-2">Chat Loading Error</h1>
        <p className="text-muted-foreground mb-4 max-w-md">
          {error?.message?.includes('fetch')
            ? 'Failed to load chat messages. This could be due to network issues or the chat may no longer exist.'
            : 'An error occurred while loading this chat.'}
        </p>
        {process.env.NODE_ENV === 'development' && error && (
          <details className="mt-4 text-left">
            <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
              Error Details (Development)
            </summary>
            <pre className="mt-2 p-3 bg-muted rounded text-xs overflow-auto max-h-40 text-left">
              {error.message}
              {error.stack && '\n\nStack:\n' + error.stack}
            </pre>
          </details>
        )}
      </div>
      <div className="flex gap-3">
        <button
          onClick={resetError}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={() => window.location.href = '/'}
          className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 transition-colors"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}

interface ChatWithErrorBoundaryProps {
  chatId?: string;
  initialMessages?: (UIMessage & { generatedByModel?: string })[];
  sharedChat?: boolean;
}

export function ChatWithErrorBoundary({ 
  chatId, 
  initialMessages, 
  sharedChat 
}: ChatWithErrorBoundaryProps) {
  // Error handler for the error boundary
  const handleChatError = React.useCallback((error: Error, errorInfo: React.ErrorInfo) => {
    console.error('ChatId page error:', error, errorInfo);
  }, []);

  return (
    <ErrorBoundary
      onError={handleChatError}
      fallback={ChatErrorFallback}
    >
      <Chat 
        chatId={chatId} 
        initialMessages={initialMessages} 
        sharedChat={sharedChat}
      />
    </ErrorBoundary>
  );
}
