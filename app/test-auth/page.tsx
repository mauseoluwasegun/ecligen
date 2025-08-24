import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";

export default async function TestAuthPage() {
  let authStatus = "Unknown";
  let error = null;

  try {
    const user = await convexAuthNextjsToken();
    authStatus = user ? "Authenticated" : "Not authenticated";
  } catch (err) {
    authStatus = "Error checking auth";
    error = err instanceof Error ? err.message : "Unknown error";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm max-w-md">
        <h1 className="text-xl font-semibold text-gray-800 mb-4">Authentication Test</h1>
        
        <div className="space-y-4">
          <div>
            <strong>Status:</strong> {authStatus}
          </div>
          
          {error && (
            <div className="text-red-600">
              <strong>Error:</strong> {error}
            </div>
          )}
          
          <div className="space-y-2">
            <a 
              href="/signin" 
              className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Go to Sign In
            </a>
            <a 
              href="/auth-debug" 
              className="block w-full text-center px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
            >
              Debug Info
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}