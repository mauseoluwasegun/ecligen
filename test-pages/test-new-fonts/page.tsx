"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useFontStore, FONT_OPTIONS } from "@/store/use-font";
import { useChatFontConfig } from "@/hooks/use-chat-font";
import { IconTypography, IconCheck, IconArrowLeft } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

export default function TestNewFonts() {
  const { chatFont, setChatFont } = useFontStore();
  const currentFont = useChatFontConfig();
  const router = useRouter();

  // Filter to show only the new fonts
  const newFonts = FONT_OPTIONS.filter(font => 
    ['space-grotesk', 'ibm-plex-sans', 'open-sans', 'noto-sans-jp'].includes(font.id)
  );

  const sampleText = {
    english: "The quick brown fox jumps over the lazy dog. ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789",
    japanese: "こんにちは世界！日本語のテキストサンプルです。ひらがな、カタカナ、漢字が含まれています。",
    mixed: "Hello 世界! This is a mixed language sample with English and 日本語 text.",
    code: "function greetWorld() {\n  return 'Hello, World!';\n}",
    numbers: "0123456789 !@#$%^&*() []{}|\\:;\"'<>,.?/",
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.back()}
          className="flex items-center gap-2"
        >
          <IconArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold">🆕 New Font Testing</h1>
          <p className="text-muted-foreground">
            Testing the newly added fonts: Space Grotesk, IBM Plex Sans, Open Sans, and Noto Sans JP
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconTypography className="h-5 w-5" />
              Current Font Selection
            </CardTitle>
            <CardDescription>
              Currently selected: <strong>{currentFont.name}</strong> ({currentFont.category})
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {newFonts.map((font) => (
                <Button
                  key={font.id}
                  variant={chatFont === font.id ? "default" : "outline"}
                  className="flex items-center gap-2 h-auto p-3"
                  onClick={() => setChatFont(font.id)}
                >
                  {chatFont === font.id && <IconCheck className="h-4 w-4" />}
                  <div className="text-left">
                    <div className="font-medium text-sm">{font.name}</div>
                    <div className="text-xs text-muted-foreground">{font.category}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Font Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {newFonts.map((font) => (
            <Card key={font.id} className="h-fit">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{font.name}</CardTitle>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{font.category}</Badge>
                    {chatFont === font.id && (
                      <Badge variant="default">Current</Badge>
                    )}
                  </div>
                </div>
                <CardDescription>{font.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* English Text */}
                <div className={`space-y-2 ${font.className}`}>
                  <h4 className="text-sm font-semibold text-muted-foreground">English Text</h4>
                  <p className="text-sm leading-relaxed">
                    {sampleText.english}
                  </p>
                </div>

                {/* Japanese Text (especially for Noto Sans JP) */}
                <div className={`space-y-2 ${font.className}`}>
                  <h4 className="text-sm font-semibold text-muted-foreground">Japanese Text</h4>
                  <p className="text-sm leading-relaxed">
                    {sampleText.japanese}
                  </p>
                </div>

                {/* Mixed Language */}
                <div className={`space-y-2 ${font.className}`}>
                  <h4 className="text-sm font-semibold text-muted-foreground">Mixed Languages</h4>
                  <p className="text-sm leading-relaxed">
                    {sampleText.mixed}
                  </p>
                </div>

                {/* Numbers and Symbols */}
                <div className={`space-y-2 ${font.className}`}>
                  <h4 className="text-sm font-semibold text-muted-foreground">Numbers & Symbols</h4>
                  <p className="text-xs font-mono bg-muted rounded p-2">
                    {sampleText.numbers}
                  </p>
                </div>

                {/* Different Weights */}
                <div className={`space-y-2 ${font.className}`}>
                  <h4 className="text-sm font-semibold text-muted-foreground">Font Weights</h4>
                  <div className="space-y-1">
                    <p className="text-sm font-light">Light: The quick brown fox</p>
                    <p className="text-sm font-normal">Normal: The quick brown fox</p>
                    <p className="text-sm font-medium">Medium: The quick brown fox</p>
                    <p className="text-sm font-semibold">Semibold: The quick brown fox</p>
                    <p className="text-sm font-bold">Bold: The quick brown fox</p>
                  </div>
                </div>

                {/* Test Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setChatFont(font.id)}
                  className={`w-full ${font.className}`}
                >
                  Test {font.name} Font
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Live Chat Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Live Chat Preview</CardTitle>
            <CardDescription>
              See how the selected font looks in a chat conversation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`space-y-4 ${currentFont.className}`}>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  U
                </div>
                <div className="flex-1">
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-sm">
                      Hello! Can you help me test these new fonts? I want to see how they look in a real conversation.
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">User • Just now</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  AI
                </div>
                <div className="flex-1">
                  <div className="bg-primary text-primary-foreground rounded-lg p-3">
                    <p className="text-sm">
                      Of course! I'd be happy to help you test the new fonts. The current font is <strong>{currentFont.name}</strong>, 
                      which is a {currentFont.category} font. Here's some sample text with different formatting:
                    </p>
                    <ul className="text-sm mt-2 space-y-1 list-disc list-inside">
                      <li><strong>Bold text</strong> for emphasis</li>
                      <li><em>Italic text</em> for style</li>
                      <li><code className="bg-black/20 px-1 rounded">Inline code</code> snippets</li>
                    </ul>
                    <p className="text-sm mt-2">
                      日本語のテキストも含まれています。How does this look?
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Assistant • Just now</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Font Information */}
        <Card>
          <CardHeader>
            <CardTitle>Font Information</CardTitle>
            <CardDescription>
              Details about the newly added fonts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {newFonts.map((font) => (
                <div key={font.id} className="space-y-2">
                  <h4 className="font-semibold">{font.name}</h4>
                  <p className="text-sm text-muted-foreground">{font.description}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline">{font.category}</Badge>
                    <Badge variant="outline">Google Fonts</Badge>
                    {font.id === 'noto-sans-jp' && (
                      <Badge variant="outline">Japanese Support</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
