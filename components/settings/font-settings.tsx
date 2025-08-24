"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { useChatFontConfig } from "@/hooks/use-chat-font";
import { IconTypography } from "@tabler/icons-react";
import { MinimalFontDropdown } from "@/components/ui/font-dropdown";

export function FontSettings() {
  const currentFontConfig = useChatFontConfig(); // SSR-safe font config
  const [mounted, setMounted] = React.useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconTypography className="h-5 w-5" />
            Chat Font
          </CardTitle>
          <CardDescription>
            Choose the font family for chat messages and content. This affects how text appears in conversations.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Font Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Font Family</label>
            <MinimalFontDropdown className="max-w-xs" />
          </div>

          {/* Preview Area */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Preview</label>
            <div className="border rounded-lg p-4 bg-muted/30">
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground mb-2">
                  Example chat window
                </div>

                {/* Chat Message */}
                <div className="bg-primary/10 rounded-xl p-3 max-w-md ml-auto">
                  <div className={cn("text-sm", currentFontConfig.className)}>
                    Why did the web developer go broke?
                  </div>
                </div>

                {/* Response */}
                <div className="space-y-2">
                  <div className={cn("text-sm", currentFontConfig.className)}>
                    Because he used up all his cache!
                  </div>

                  <div className={cn("text-sm", currentFontConfig.className)}>
                    Here's another 2 jokes:
                  </div>

                  <ul className="space-y-1 ml-4">
                    <li className={cn("text-sm", currentFontConfig.className)}>
                      • I told my font it wasn't my type. Now it's feeling sans-serif.
                    </li>
                    <li className={cn("text-sm", currentFontConfig.className)}>
                      • Why did the computer get cold? It left its Windows open.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Font Information */}
      <Card>
        <CardHeader>
          <CardTitle>Font Information</CardTitle>
          <CardDescription>
            Details about the currently selected font.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-sm mb-2">Current Selection</h4>
              <div className="space-y-1">
                <p className="text-sm">
                  <span className="text-muted-foreground">Name:</span> {currentFontConfig.name}
                </p>
                <p className="text-sm">
                  <span className="text-muted-foreground">Category:</span> {currentFontConfig.category === "mono" ? "Monospace" : "Sans-serif"}
                </p>
                <p className="text-sm">
                  <span className="text-muted-foreground">Description:</span> {currentFontConfig.description}
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-sm mb-2">Sample Text</h4>
              <div className={cn("text-sm p-3 bg-muted/50 rounded border", currentFontConfig.className)}>
                {currentFontConfig.previewText}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
