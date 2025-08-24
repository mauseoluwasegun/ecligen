"use client";

import { ThinkingMessage, WebSearchThinkingMessage, ImageGenThinkingMessage, ToolThinkingMessage } from "@/components/thinking-message";

export default function TestThinkingMessage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🤔 Thinking Message Components</h1>
        <p className="text-muted-foreground">
          Loading states for AI assistant and web search
        </p>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">General Thinking Message</h2>
          <div className="border rounded-lg p-4 bg-background">
            <ThinkingMessage />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Web Search Thinking Message</h2>
          <div className="border rounded-lg p-4 bg-background">
            <WebSearchThinkingMessage />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Image Generation Thinking Message</h2>
          <div className="border rounded-lg p-4 bg-background">
            <ImageGenThinkingMessage />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Tool Thinking Messages</h2>
          <div className="border rounded-lg p-4 bg-background space-y-4">
            <ToolThinkingMessage />
            <ToolThinkingMessage toolName="Calculator" />
            <ToolThinkingMessage toolName="Code Interpreter" />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">All Animations Together</h2>
          <div className="border rounded-lg p-4 bg-background space-y-4">
            <ThinkingMessage />
            <WebSearchThinkingMessage />
            <ImageGenThinkingMessage />
            <ToolThinkingMessage toolName="File Reader" />
          </div>
        </div>
      </div>
    </div>
  );
}
