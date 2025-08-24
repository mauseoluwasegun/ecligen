"use client";

import * as React from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { IconUser, IconMail, IconCalendar, IconShield, IconEdit, IconCheck, IconX } from "@tabler/icons-react";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function UserProfile() {
  const user = useQuery(api.user.current);
  const { signOut } = useAuthActions();
  const router = useRouter();
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedName, setEditedName] = React.useState("");

  React.useEffect(() => {
    if (user?.name) {
      setEditedName(user.name);
    }
  }, [user?.name]);

  if (!user) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="flex items-center justify-center p-6">
            <p className="text-muted-foreground">Loading user information...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSaveProfile = () => {
    // Note: In a real implementation, you would call a Convex mutation here
    // For now, we'll just show a toast and reset editing state
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedName(user.name || "");
    setIsEditing(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getProviderBadge = () => {
    // Determine provider based on email domain or other indicators
    if (user.email?.includes("gmail.com") || user.email?.includes("googlemail.com")) {
      return <Badge variant="secondary">Google</Badge>;
    }
    if (user.image?.includes("github")) {
      return <Badge variant="secondary">GitHub</Badge>;
    }
    return <Badge variant="outline">OAuth</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Profile Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconUser className="h-5 w-5" />
            Profile Information
          </CardTitle>
          <CardDescription>
            Manage your personal information and account details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar and Basic Info */}
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.image} alt={user.name || "User"} />
              <AvatarFallback className="text-lg">
                {user.name ? getInitials(user.name) : "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                {getProviderBadge()}
                <Badge variant="outline">Verified</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Account created via OAuth provider
              </p>
            </div>
          </div>

          <Separator />

          {/* Editable Fields */}
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <IconUser className="h-4 w-4" />
                Display Name
              </Label>
              {isEditing ? (
                <div className="flex gap-2">
                  <Input
                    id="name"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    placeholder="Enter your display name"
                  />
                  <Button size="sm" onClick={handleSaveProfile}>
                    <IconCheck className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                    <IconX className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Input
                    value={user.name || "Not set"}
                    readOnly
                    className="bg-muted"
                  />
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                    <IconEdit className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="grid gap-2">
              <Label className="flex items-center gap-2">
                <IconMail className="h-4 w-4" />
                Email Address
              </Label>
              <Input
                value={user.email || "Not available"}
                readOnly
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed as it's managed by your OAuth provider.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconShield className="h-5 w-5" />
            Account Information
          </CardTitle>
          <CardDescription>
            View your account details and security information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <IconCalendar className="h-4 w-4" />
                Account Created
              </Label>
              <p className="text-sm text-muted-foreground">
                {user._creationTime ? new Date(user._creationTime).toLocaleDateString() : "Unknown"}
              </p>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">User ID</Label>
              <p className="text-sm text-muted-foreground font-mono">
                {user._id}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Actions Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions that affect your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={async () => {
              if (confirm("Are you sure you want to sign out?")) {
                await signOut();
                router.push("/signin");
              }
            }}
          >
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
