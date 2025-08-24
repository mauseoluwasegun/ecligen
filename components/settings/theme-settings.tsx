"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IconMoon, IconSun, IconDeviceDesktop } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { FontSettings } from "@/components/settings/font-settings";

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const themes = [
    { value: "light", label: "Light", icon: IconSun },
    { value: "dark", label: "Dark", icon: IconMoon },
    { value: "system", label: "System", icon: IconDeviceDesktop },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>
            Choose how the interface looks. Select a single theme, or sync with your system and automatically switch between day and night themes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {themes.map(({ value, label, icon: Icon }) => (
              <Button
                key={value}
                variant={theme === value ? "default" : "outline"}
                className={cn(
                  "flex items-center gap-2 h-auto p-4 justify-start",
                  theme === value && "ring-2 ring-ring ring-offset-2"
                )}
                onClick={() => setTheme(value)}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Theme Preview</CardTitle>
          <CardDescription>
            Preview how different elements look in the current theme.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border p-4 space-y-2">
            <h3 className="font-semibold">Sample Content</h3>
            <p className="text-muted-foreground">
              This is how regular text appears in the current theme.
            </p>
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded bg-primary"></div>
              <div className="h-8 w-8 rounded bg-secondary"></div>
              <div className="h-8 w-8 rounded bg-muted"></div>
            </div>
          </div>
        </CardContent>
      </Card>

      <FontSettings />
    </div>
  );
}
