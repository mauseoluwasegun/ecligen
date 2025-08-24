import { ConvexAuthClientProvider } from "@/components/providers/convex-auth-client-provider";
import { ConvexAuthServerProvider } from "@/components/providers/convex-auth-server-provider";
import { ThemeProvider } from "next-themes";
import { FontProvider } from "@/components/providers/font-provider";

export function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ConvexAuthServerProvider>
      <ConvexAuthClientProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <FontProvider>
            {children}
          </FontProvider>
        </ThemeProvider>
      </ConvexAuthClientProvider>
    </ConvexAuthServerProvider>
  );
}
