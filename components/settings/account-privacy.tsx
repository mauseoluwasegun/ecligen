"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { IconShield, IconEye, IconEyeOff, IconLock, IconUserCheck } from "@tabler/icons-react";

export function AccountPrivacy() {
  const [profileVisibility, setProfileVisibility] = React.useState(true);
  const [dataSharing, setDataSharing] = React.useState(false);
  const [analyticsOptIn, setAnalyticsOptIn] = React.useState(true);
  const [marketingEmails, setMarketingEmails] = React.useState(false);

  return (
    <div className="space-y-6">
      {/* Privacy Settings Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconShield className="h-5 w-5" />
            Privacy Settings
          </CardTitle>
          <CardDescription>
            Control how your information is shared and used across the platform.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Visibility */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="flex items-center gap-2">
                <IconEye className="h-4 w-4" />
                Profile Visibility
              </Label>
              <p className="text-sm text-muted-foreground">
                Make your profile visible to other users
              </p>
            </div>
            <Switch
              checked={profileVisibility}
              onCheckedChange={setProfileVisibility}
            />
          </div>

          <Separator />

          {/* Data Sharing */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="flex items-center gap-2">
                <IconUserCheck className="h-4 w-4" />
                Data Sharing
              </Label>
              <p className="text-sm text-muted-foreground">
                Allow sharing of anonymized usage data for service improvement
              </p>
            </div>
            <Switch
              checked={dataSharing}
              onCheckedChange={setDataSharing}
            />
          </div>

          <Separator />

          {/* Analytics */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Analytics & Performance</Label>
              <p className="text-sm text-muted-foreground">
                Help us improve the service by sharing analytics data
              </p>
            </div>
            <Switch
              checked={analyticsOptIn}
              onCheckedChange={setAnalyticsOptIn}
            />
          </div>

          <Separator />

          {/* Marketing Communications */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Marketing Communications</Label>
              <p className="text-sm text-muted-foreground">
                Receive emails about new features and updates
              </p>
            </div>
            <Switch
              checked={marketingEmails}
              onCheckedChange={setMarketingEmails}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Management Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconLock className="h-5 w-5" />
            Data Management
          </CardTitle>
          <CardDescription>
            Manage your personal data and privacy preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" className="justify-start">
              Download My Data
            </Button>
            <Button variant="outline" className="justify-start">
              Privacy Policy
            </Button>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-destructive">Danger Zone</h4>
            <p className="text-sm text-muted-foreground">
              Permanently delete your account and all associated data.
            </p>
            <Button variant="destructive" size="sm">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
