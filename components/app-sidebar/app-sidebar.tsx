"use client";

import * as React from "react";
import { NavMain } from "@/components/app-sidebar/nav-main";
import { Chats } from "@/components/app-sidebar/sidebar-chats";
import { ChatSearch } from "@/components/app-sidebar/chat-search";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { IconSquareRoundedPlus } from "@tabler/icons-react";
import { NavUser } from "@/components/app-sidebar/nav-user";
import Image from "next/image";
import { useChatFont } from "@/hooks/use-chat-font";

const navMain = [
  {
    title: "New Chat",
    url: "/",
    icon: IconSquareRoundedPlus,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const chatFontClass = useChatFont();

  return (
    <Sidebar className={`border-r-0 ${chatFontClass}`} {...props}>
      <SidebarHeader>
        <SidebarMenu className="flex flex-row justify-between items-center gap-2">
          <SidebarMenuItem>
            <div className="flex items-center px-3 py-2">
              {/* Light mode logo (black) */}
              <Image
                src="/incli-black.svg"
                alt="Incligen Logo"
                width={90}
                height={30}
                className="dark:hidden"
                priority
              />
              {/* Dark mode logo (white) */}
              <Image
                src="/incli-white.svg"
                alt="Incligen Logo"
                width={90}
                height={30}
                className="hidden dark:block"
                priority
              />
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarTrigger className="cursor-pointer" />
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="px-3 pb-2">
          <ChatSearch
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>
        <NavMain items={navMain} />
      </SidebarHeader>
      <SidebarContent>
        <Chats searchQuery={searchQuery} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
