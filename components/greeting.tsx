"use client";

import React from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useChatFont } from "@/hooks/use-chat-font";

interface GreetingProps {
  className?: string;
}

export function Greeting({ className }: GreetingProps) {
  const user = useQuery(api.user.current);
  const chatFontClass = useChatFont();

  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const getFirstName = () => {
    if (user?.name) {
      // Extract first name from full name
      return user.name.split(' ')[0];
    }
    if (user?.email) {
      // Extract name from email (before @)
      const emailName = user.email.split('@')[0];
      // Capitalize first letter and clean up
      const cleanName = emailName.replace(/[._-]/g, '');
      return cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
    }
    return "there";
  };

  const greeting = getTimeBasedGreeting();
  const firstName = getFirstName();

  return (
    <div className={`text-center mb-[33.6px] ${chatFontClass} ${className || ""}`}>
      <h2 className="text-4xl md:text-5xl font-light text-greeting-text tracking-wide">
        {greeting}, {firstName}
      </h2>
    </div>
  );
}
