"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontDropdown, MinimalFontDropdown, useFontDropdown } from "@/components/ui/font-dropdown";
import { FontSettings } from "@/components/settings/font-settings";
import { IconTypography, IconArrowLeft, IconDroplet } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

export default function TestFontDropdown() {
  const router = useRouter();
  const { currentFont } = useFontDropdown();

  return (
    <div className="container mx-auto p-4 sm:p-6 space-y-6">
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
          <h1 className="text-2xl sm:text-3xl font-bold">🎨 Font Dropdown UI Test</h1>
          <p className="text-sm text-muted-foreground">
            Testing the new dropdown-style font selector interface
          </p>
        </div>
      </div>

      {/* Current Font Display */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconTypography className="h-5 w-5" />
            Current Font
          </CardTitle>
          <CardDescription>
            Currently selected: <strong className={currentFont.className}>{currentFont.name}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className={`p-4 bg-muted/30 rounded-lg border ${currentFont.className}`}>
            <p className="text-sm mb-2">Sample text in {currentFont.name}:</p>
            <p className="text-base leading-relaxed">
              {currentFont.previewText}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Minimal Dropdown (Like your image) */}
      <Card>
        <CardHeader>
          <CardTitle>Minimal Font Dropdown</CardTitle>
          <CardDescription>
            Simple dropdown that matches the style from your image
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Font Family</label>
            <MinimalFontDropdown className="max-w-xs" />
          </div>
          
          <div className="text-xs text-muted-foreground">
            This is the minimal version that closely matches your reference image
          </div>
        </CardContent>
      </Card>

      {/* Full Featured Dropdown */}
      <Card>
        <CardHeader>
          <CardTitle>Full Featured Font Dropdown</CardTitle>
          <CardDescription>
            Enhanced dropdown with preview and detailed information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FontDropdown showPreview={true} />
        </CardContent>
      </Card>

      {/* Settings Integration */}
      <Card>
        <CardHeader>
          <CardTitle>Settings Integration</CardTitle>
          <CardDescription>
            How it appears in the actual Settings → Theme → Chat Font page
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FontSettings />
        </CardContent>
      </Card>

      {/* Style Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Style Comparison</CardTitle>
          <CardDescription>
            Different variations of the font selector
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Compact Style */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Compact Style</h4>
            <div className="max-w-sm">
              <MinimalFontDropdown />
            </div>
          </div>

          {/* Medium Style */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Medium Style (with icons)</h4>
            <div className="max-w-md">
              <FontDropdown showPreview={false} />
            </div>
          </div>

          {/* Full Style */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Full Style (with preview)</h4>
            <div className="max-w-2xl">
              <FontDropdown showPreview={true} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chat Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Live Chat Preview</CardTitle>
          <CardDescription>
            See how the selected font looks in a real chat conversation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-w-2xl">
            {/* Example chat window header */}
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-t-lg border-b">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Example chat window
              </div>
            </div>

            {/* Chat messages */}
            <div className="space-y-3 p-4 bg-muted/10 rounded-b-lg">
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-lg px-3 py-2 max-w-[80%]">
                  <p className={`text-sm ${currentFont.className}`}>
                    Why did the web developer go broke?
                  </p>
                </div>
              </div>

              <div className="flex justify-start">
                <div className="bg-background border rounded-lg px-3 py-2 max-w-[80%]">
                  <p className={`text-sm ${currentFont.className}`}>
                    Because he used up all his cache!
                  </p>
                  <div className={`mt-2 text-sm ${currentFont.className}`}>
                    <p>Here&apos;s another 2 jokes:</p>
                    <ul className="mt-1 space-y-1 text-sm">
                      <li>• I told my font it wasn&apos;t my type. Now it&apos;s feeling sans-serif.</li>
                      <li>• Why did the computer get cold? It left its Windows open.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-green-600">✅ Features Implemented</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Clean dropdown interface</li>
                  <li>• Real-time font preview</li>
                  <li>• Chat conversation preview</li>
                  <li>• Responsive design</li>
                  <li>• TypeScript support</li>
                  <li>• SSR-safe rendering</li>
                  <li>• Accessible keyboard navigation</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-blue-600">🎨 Design Highlights</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Matches your reference image style</li>
                  <li>• Clean, minimal interface</li>
                  <li>• Consistent with existing UI</li>
                  <li>• Dark mode compatible</li>
                  <li>• Smooth animations</li>
                  <li>• Professional appearance</li>
                  <li>• Mobile-friendly</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
