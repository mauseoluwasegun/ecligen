"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  IconMicrophoneOff,
  IconArrowUp,
  IconCheck,
  IconX,
  IconInfoCircle
} from "@tabler/icons-react";

// Music Equalizer Icon Component
const MusicEqualizerIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 14 14"
    width={size}
    height={size}
  >
    <g>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M7.75 0.851a0.75 0.75 0 0 0 -1.5 0V13.15a0.75 0.75 0 0 0 1.5 0V0.851ZM4 2.466a0.75 0.75 0 0 1 0.75 0.75v7.568a0.75 0.75 0 1 1 -1.5 0V3.216a0.75 0.75 0 0 1 0.75 -0.75ZM1 4.831a0.75 0.75 0 0 1 0.75 0.75V8.42a0.75 0.75 0 0 1 -1.5 0V5.581a0.75 0.75 0 0 1 0.75 -0.75Zm9 -2.365a0.75 0.75 0 0 1 0.75 0.75v7.568a0.75 0.75 0 1 1 -1.5 0V3.216a0.75 0.75 0 0 1 0.75 -0.75Zm3.75 3.115a0.75 0.75 0 0 0 -1.5 0V8.42a0.75 0.75 0 0 0 1.5 0V5.581Z"
        clipRule="evenodd"
        strokeWidth="1"
      />
    </g>
  </svg>
);
import { useState } from "react";

export default function TestVoiceModePage() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">🎤 Voice Mode Icon Test</h1>
        <p className="text-muted-foreground">
          Testing the dynamic voice mode / send button functionality
        </p>
      </div>

      <div className="grid gap-6">
        {/* Interactive Demo */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconInfoCircle className="h-5 w-5 text-blue-600" />
              Interactive Demo
            </CardTitle>
            <CardDescription>
              Type in the input below to see the icon change dynamically
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-4 border rounded-lg bg-muted/50">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type something to see the icon change..."
                className="flex-1 bg-transparent border-none outline-none text-sm"
              />
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary text-primary-foreground">
                {inputValue.trim() ? (
                  <IconArrowUp size={18} />
                ) : (
                  <MusicEqualizerIcon size={18} />
                )}
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {inputValue.trim()
                ? "✅ Send icon is shown (ready to submit message)"
                : "🎵 Music equalizer icon is shown (ready to navigate to voice chat)"
              }
            </div>
          </CardContent>
        </Card>

        {/* Behavior Explanation */}
        <Card>
          <CardHeader>
            <CardTitle>📋 Behavior Specification</CardTitle>
            <CardDescription>How the voice mode icon works</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconMicrophoneOff className="h-3 w-3" />
                    Voice Mode
                  </Badge>
                  <span className="text-sm text-muted-foreground">When input is empty</span>
                </div>
                <ul className="text-sm space-y-1 text-muted-foreground ml-4">
                  <li>• Shows voice mode icon (microphone off)</li>
                  <li>• Clicking navigates to /voice-chat</li>
                  <li>• Button is always enabled</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="default" className="flex items-center gap-1">
                    <IconArrowUp className="h-3 w-3" />
                    Send Mode
                  </Badge>
                  <span className="text-sm text-muted-foreground">When user types</span>
                </div>
                <ul className="text-sm space-y-1 text-muted-foreground ml-4">
                  <li>• Shows send icon (arrow up)</li>
                  <li>• Clicking submits the message</li>
                  <li>• Button enabled when text exists</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Implementation Details */}
        <Card>
          <CardHeader>
            <CardTitle>⚙️ Implementation Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <IconCheck className="h-4 w-4 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Dynamic Icon Switching</p>
                  <p className="text-xs text-muted-foreground">
                    Icon changes based on <code>prompt.trim()</code> condition
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <IconCheck className="h-4 w-4 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Dynamic Click Handler</p>
                  <p className="text-xs text-muted-foreground">
                    <code>onClick={`{prompt.trim() ? handleOnSubmit : handleVoiceModeClick}`}</code>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <IconCheck className="h-4 w-4 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Voice Chat Navigation</p>
                  <p className="text-xs text-muted-foreground">
                    Navigates to <code>/voice-chat</code> when input is empty
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <IconCheck className="h-4 w-4 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Preserved Voice Input</p>
                  <p className="text-xs text-muted-foreground">
                    Existing voice input functionality remains untouched
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Example */}
        <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
          <CardHeader>
            <CardTitle className="text-green-800 dark:text-green-200">
              💻 Code Implementation
            </CardTitle>
          </CardHeader>
          <CardContent className="text-green-700 dark:text-green-300">
            <pre className="text-xs overflow-x-auto">
{`<Button
  size="icon"
  disabled={isLoading}
  onClick={prompt.trim() ? handleOnSubmit : handleVoiceModeClick}
  className="size-9 rounded-full"
>
  {isLoading ? (
    <span className="size-3 rounded-xs" />
  ) : prompt.trim() ? (
    <IconArrowUp size={18} />
  ) : (
    <MusicEqualizerIcon size={18} />
  )}
</Button>`}
            </pre>
          </CardContent>
        </Card>

        {/* Test Instructions */}
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
          <CardHeader>
            <CardTitle className="text-blue-800 dark:text-blue-200">
              🧪 Testing Instructions
            </CardTitle>
          </CardHeader>
          <CardContent className="text-blue-700 dark:text-blue-300">
            <ol className="space-y-2 text-sm">
              <li>1. Go to the main chat page (<code>/</code>)</li>
              <li>2. Look at the input box - you should see a voice mode icon (microphone off)</li>
              <li>3. Click the voice mode icon - it should navigate to <code>/voice-chat</code></li>
              <li>4. Go back to chat and start typing in the input</li>
              <li>5. The icon should change to a send icon (arrow up)</li>
              <li>6. Click the send icon - it should submit your message</li>
              <li>7. After sending, the icon should return to voice mode</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
