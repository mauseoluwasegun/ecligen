"use client";

import { useState } from "react";
import { ManageKeys } from "@/components/settings/manage-keys";
import { ThemeSettings } from "@/components/settings/theme-settings";
import { UserProfile } from "@/components/settings/user-profile";
import { AccountPrivacy } from "@/components/settings/account-privacy";
import { Billing } from "@/components/settings/billing";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { IconChevronLeft } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const settingsOptions = [
  {
    value: "profile",
    label: "Profile",
    Component: UserProfile,
  },
  {
    value: "appearance",
    label: "Appearance",
    Component: ThemeSettings,
  },
  {
    value: "account-privacy",
    label: "Account Privacy",
    Component: AccountPrivacy,
  },
  {
    value: "billing",
    label: "Billing",
    Component: Billing,
  },
] as const;

export default function SettingsPage() {
  const router = useRouter();
  const [activeOption, setActiveOption] = useState<typeof settingsOptions[number]["value"]>(settingsOptions[0].value);

  const ActiveComponent = settingsOptions.find(option => option.value === activeOption)?.Component || UserProfile;

  const handleOptionSelect = (value: typeof settingsOptions[number]["value"]) => {
    setActiveOption(value);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Desktop Header */}
      <header className="hidden md:flex flex-shrink-0 border-b bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="h-16 flex items-center justify-between px-4">
            <Button
              size="sm"
              type="button"
              variant="ghost"
              onClick={() => router.back()}
            >
              <IconChevronLeft /> Back
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Layout - Fixed Header with Scrollable Content */}
      <div className="md:hidden flex flex-col h-full">
        {/* Fixed Header - stays at top with enhanced visual separation */}
        <div className="flex-shrink-0 bg-background/95 backdrop-blur-sm border-b border-border/50 shadow-sm">
          <div className="px-4 pt-3 pb-3">
            {/* Back Button */}
            <Button
              size="sm"
              type="button"
              variant="ghost"
              onClick={() => router.back()}
              className="mb-2"
            >
              <IconChevronLeft /> Back
            </Button>

            {/* Settings Title */}
            <h1 className="text-xl font-semibold mb-3">Settings</h1>

            {/* Horizontal Navigation with enhanced styling */}
            <div className="overflow-x-auto">
              <div className="flex gap-2 pb-2">
                {settingsOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleOptionSelect(option.value)}
                    className={cn(
                      "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap touch-manipulation",
                      activeOption === option.value
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 hover:shadow-sm"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area - takes remaining height with clear separation */}
        <div className="flex-1 overflow-y-auto bg-background">
          <div className="px-4 py-6">
            <ActiveComponent />
          </div>
        </div>
      </div>

      {/* Main Content Area - Desktop Only */}
      <div className="hidden md:flex flex-1 overflow-hidden">
        {/* Desktop Fixed Left Sidebar */}
        <div className="w-80 flex-shrink-0 border-r bg-background">
          <div className="p-6">
            <h1 className="text-2xl font-semibold mb-6">Settings</h1>
            <nav className="space-y-1">
              {settingsOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleOptionSelect(option.value)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    activeOption === option.value
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Desktop Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            <ActiveComponent />
          </div>
        </div>
      </div>
    </div>
  );
}
