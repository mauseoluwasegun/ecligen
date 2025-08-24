"use client";

import { buttonVariants } from "@/components/copy-button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { IconSquareRoundedPlus } from "@tabler/icons-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ShareChatButton } from "@/components/share-chat-button";

export function AppHeader() {
  const { isMobile, open } = useSidebar();

  return (
    <header
      className={cn(
        "absolute z-50 top-0 right-0 w-full p-4 flex gap-2 transition-all",
        // Show border and background on mobile or when sidebar is closed
        (isMobile || !open) && "border-b bg-background lg:border-0 lg:bg-transparent",
        // Adjust layout based on sidebar state
        open && !isMobile ? "justify-end" : "justify-between"
      )}
    >
      {/* Show sidebar trigger and new chat icon (mobile only) when sidebar is closed or on mobile */}
      {(!open || isMobile) && (
        <div className="flex items-center gap-2">
          <SidebarTrigger className="cursor-pointer" />
          {/* New chat icon - only show on mobile next to collapse icon */}
          {isMobile && (
            <Link
              href="/"
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  size: "icon",
                }),
                "size-7"
              )}
            >
              <IconSquareRoundedPlus />
            </Link>
          )}
        </div>
      )}

      {/* Action buttons on the right - no new chat icon here */}
      <div className="flex items-center gap-2">
        <ShareChatButton />
        <ThemeToggle />
      </div>
    </header>
  );
}
