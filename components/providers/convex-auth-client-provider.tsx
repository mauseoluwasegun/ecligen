"use client";

import { ConvexAuthNextjsProvider } from "@convex-dev/auth/nextjs";
import { ConvexReactClient } from "convex/react";
import { ReactNode } from "react";

// Check if Convex URL is available
const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

if (!convexUrl) {
  console.error("NEXT_PUBLIC_CONVEX_URL environment variable is not set. Please add it to your .env.local file.");
}

const convex = new ConvexReactClient(convexUrl || "https://placeholder.convex.cloud");

export function ConvexAuthClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  // If no Convex URL is provided, render children without the provider
  if (!convexUrl) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md m-4">
        <h2 className="text-red-800 font-semibold mb-2">Configuration Error</h2>
        <p className="text-red-700 mb-2">
          Missing <code className="bg-red-100 px-1 rounded">NEXT_PUBLIC_CONVEX_URL</code> environment variable.
        </p>
        <p className="text-red-700">
          Please add your Convex deployment URL to <code className="bg-red-100 px-1 rounded">.env.local</code>
        </p>
      </div>
    );
  }

  return (
    <ConvexAuthNextjsProvider client={convex}>
      {children}
    </ConvexAuthNextjsProvider>
  );
}
