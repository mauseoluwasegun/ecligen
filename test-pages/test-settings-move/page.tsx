"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  IconCheck,
  IconArrowRight,
  IconSettings,
  IconDotsVertical,
  IconUser,
  IconShare,
  IconPalette
} from "@tabler/icons-react";

export default function TestSettingsMoveePage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">⚙️ Settings Icon Relocation</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Testing the relocation of settings icon from top right to bottom left sidebar
        </p>
      </div>

      {/* Change Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconCheck className="h-5 w-5 text-green-600" />
            Settings Icon Successfully Moved
          </CardTitle>
          <CardDescription>
            Relocated settings icon from header to sidebar footer while preserving all functionality
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-red-600">❌ Removed From Header</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Settings icon removed from top right</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Header now only has Share and Theme toggle</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Cleaner header layout achieved</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-green-600">✅ Added to Sidebar Footer</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Three dots icon replaced with settings icon</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Settings menu item added to dropdown</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>All existing functionality preserved</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visual Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>🔄 Before vs After Comparison</CardTitle>
          <CardDescription>Visual representation of the changes made</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Before */}
          <div className="space-y-3">
            <h4 className="font-medium text-red-600">❌ Before (Original Layout)</h4>
            <div className="border rounded-lg p-4 bg-muted/50">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between p-2 border rounded bg-background">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Sidebar Toggle</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <IconShare className="h-3 w-3" />
                      Share
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1 bg-red-100 text-red-700">
                      <IconSettings className="h-3 w-3" />
                      Settings
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <IconPalette className="h-3 w-3" />
                      Theme
                    </Badge>
                  </div>
                </div>
                
                {/* Sidebar Footer */}
                <div className="flex items-center justify-between p-2 border rounded bg-background">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <IconUser className="h-3 w-3" />
                      User Profile
                    </Badge>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1 bg-red-100 text-red-700">
                    <IconDotsVertical className="h-3 w-3" />
                    Three Dots
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <div className="flex items-center gap-2 text-blue-600">
              <IconArrowRight className="h-6 w-6" />
              <span className="font-medium">Moved</span>
              <IconArrowRight className="h-6 w-6" />
            </div>
          </div>

          {/* After */}
          <div className="space-y-3">
            <h4 className="font-medium text-green-600">✅ After (New Layout)</h4>
            <div className="border rounded-lg p-4 bg-muted/50">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between p-2 border rounded bg-background">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Sidebar Toggle</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <IconShare className="h-3 w-3" />
                      Share
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <IconPalette className="h-3 w-3" />
                      Theme
                    </Badge>
                  </div>
                </div>
                
                {/* Sidebar Footer */}
                <div className="flex items-center justify-between p-2 border rounded bg-background">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <IconUser className="h-3 w-3" />
                      User Profile
                    </Badge>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1 bg-green-100 text-green-700">
                    <IconSettings className="h-3 w-3" />
                    Settings
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Details */}
      <Card>
        <CardHeader>
          <CardTitle>⚙️ Implementation Details</CardTitle>
          <CardDescription>Technical changes made to achieve the relocation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-blue-600">📁 Files Modified</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-2 border rounded bg-background">
                  <Badge variant="outline">Modified</Badge>
                  <code className="text-sm">components/app-header.tsx</code>
                </div>
                <div className="flex items-center gap-2 p-2 border rounded bg-background">
                  <Badge variant="outline">Modified</Badge>
                  <code className="text-sm">components/app-sidebar/nav-user.tsx</code>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-purple-600">🔧 Key Changes</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Removed settings link from header</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Replaced IconDotsVertical with IconSettings</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Added settings menu item to dropdown</span>
                </li>
                <li className="flex items-center gap-2">
                  <IconCheck className="h-4 w-4 text-green-600" />
                  <span>Preserved all navigation functionality</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Functionality Verification */}
      <Card>
        <CardHeader>
          <CardTitle>🧪 Functionality Verification</CardTitle>
          <CardDescription>How to test that all functionality remains intact</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
              <h4 className="font-medium mb-2 text-blue-800 dark:text-blue-200">✅ Settings Access</h4>
              <ol className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                <li>1. Look at the bottom left of the sidebar</li>
                <li>2. Find the user profile section</li>
                <li>3. Click on the settings icon (gear icon)</li>
                <li>4. Select "Settings" from the dropdown menu</li>
                <li>5. Verify you're redirected to /settings page</li>
              </ol>
            </div>

            <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950">
              <h4 className="font-medium mb-2 text-green-800 dark:text-green-200">✅ Header Cleanup</h4>
              <ol className="space-y-1 text-sm text-green-700 dark:text-green-300">
                <li>1. Look at the top right of the header</li>
                <li>2. Verify only Share and Theme toggle icons are present</li>
                <li>3. Confirm settings icon is no longer in header</li>
                <li>4. Test that Share and Theme toggle still work</li>
              </ol>
            </div>

            <div className="p-4 border rounded-lg bg-purple-50 dark:bg-purple-950">
              <h4 className="font-medium mb-2 text-purple-800 dark:text-purple-200">✅ User Menu</h4>
              <ol className="space-y-1 text-sm text-purple-700 dark:text-purple-300">
                <li>1. Click on the settings icon in sidebar footer</li>
                <li>2. Verify dropdown shows user info, Settings, and Log out</li>
                <li>3. Test Settings menu item navigation</li>
                <li>4. Test Log out functionality still works</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200">
            ✨ Benefits of the Change
          </CardTitle>
        </CardHeader>
        <CardContent className="text-green-700 dark:text-green-300">
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div><strong>🎯 Better Organization:</strong> Settings grouped with user-related actions</div>
              <div><strong>🧹 Cleaner Header:</strong> Reduced visual clutter in top navigation</div>
              <div><strong>📱 Mobile Friendly:</strong> More space for essential header actions</div>
            </div>
            <div className="space-y-2">
              <div><strong>🔄 Logical Grouping:</strong> User settings with user profile makes sense</div>
              <div><strong>⚡ Same Functionality:</strong> All features work exactly as before</div>
              <div><strong>🎨 Consistent Design:</strong> Follows common UI patterns</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
