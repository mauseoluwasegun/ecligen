"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconDeviceMobile, IconDeviceDesktop, IconSquareRoundedPlus, IconSettings, IconLayoutSidebar } from "@tabler/icons-react";

export default function TestHeaderLayoutPage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">📱 Header Layout Test</h1>
        <p className="text-muted-foreground">
          Testing the new chat icon positioning in mobile and desktop views
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconDeviceMobile className="h-5 w-5 text-blue-600" />
              Mobile View Layout
            </CardTitle>
            <CardDescription>How the header appears on mobile devices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconLayoutSidebar className="h-3 w-3" />
                    Collapse
                  </Badge>
                  <Badge variant="default" className="flex items-center gap-1">
                    <IconSquareRoundedPlus className="h-3 w-3" />
                    New Chat
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconSettings className="h-3 w-3" />
                    Settings
                  </Badge>
                  <Badge variant="outline">Theme</Badge>
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              ✅ <strong>Mobile:</strong> New Chat icon is positioned next to the Collapse icon (left side)
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconDeviceDesktop className="h-5 w-5 text-green-600" />
              Desktop View Layout
            </CardTitle>
            <CardDescription>How the header appears on desktop with sidebar open</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <div className="flex justify-end items-center">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconSettings className="h-3 w-3" />
                    Settings
                  </Badge>
                  <Badge variant="outline">Theme</Badge>
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              ✅ <strong>Desktop:</strong> New Chat icon is removed from the header (available in sidebar)
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconDeviceDesktop className="h-5 w-5 text-orange-600" />
              Desktop View Layout (Sidebar Closed)
            </CardTitle>
            <CardDescription>How the header appears on desktop when sidebar is collapsed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconLayoutSidebar className="h-3 w-3" />
                    Collapse
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <IconSettings className="h-3 w-3" />
                    Settings
                  </Badge>
                  <Badge variant="outline">Theme</Badge>
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              ✅ <strong>Desktop (Sidebar Closed):</strong> New Chat icon is not shown (user can access via sidebar)
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">✅ Changes Summary</CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <ul className="space-y-2">
            <li>
              <strong>Mobile View:</strong> New Chat icon moved from settings area to collapse icon area (left side)
            </li>
            <li>
              <strong>Desktop View:</strong> New Chat icon completely removed from header (available in sidebar)
            </li>
            <li>
              <strong>Responsive:</strong> Layout adapts automatically based on screen size and sidebar state
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>
          To test the actual behavior, resize your browser window or use developer tools to simulate mobile view.
          <br />
          The sidebar can be toggled using the collapse icon to see different states.
        </p>
      </div>
    </div>
  );
}
