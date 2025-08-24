import { ChatWithErrorBoundary } from "@/components/chat-with-error-boundary";
import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  // Check if Convex is properly configured
  if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm max-w-md">
          <h1 className="text-xl font-semibold text-gray-800 mb-4">Configuration Required</h1>
          <p className="text-gray-600 mb-4">
            Please configure your Convex deployment URL in the <code className="bg-gray-100 px-1 rounded">.env.local</code> file.
          </p>
          <div className="bg-gray-50 p-3 rounded border text-sm">
            <code>NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud</code>
          </div>
        </div>
      </div>
    );
  }

  try {
    const user = await convexAuthNextjsToken();
    if (!user) redirect("/signin");

    return <ChatWithErrorBoundary key={`home-${Math.random()}`} />;
  } catch (error) {
    // Check if it's a Next.js redirect error (these should be allowed to pass through)
    if (error && typeof error === 'object' && 'digest' in error && 
        typeof error.digest === 'string' && error.digest.includes('NEXT_REDIRECT')) {
      throw error;
    }
    
    console.error("Authentication error:", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="p-8 bg-white border border-red-200 rounded-lg shadow-sm max-w-md">
          <h1 className="text-xl font-semibold text-red-800 mb-4">Authentication Error</h1>
          <p className="text-red-600 mb-4">
            There was an issue with authentication. Please try signing in again.
          </p>
          <div className="text-sm text-gray-500 mb-4">
            Error: {error instanceof Error ? error.message : "Unknown error"}
          </div>
          <a 
            href="/signin" 
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Go to Sign In
          </a>
        </div>
      </div>
    );
  }
}
