export default function TestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">✅ Application Test</h1>
        <p className="text-gray-600 mb-4">
          If you can see this page, the basic Next.js setup is working correctly.
        </p>
        <div className="space-y-2 text-sm text-gray-500">
          <p>✓ React rendering</p>
          <p>✓ Tailwind CSS</p>
          <p>✓ Font loading</p>
          <p>✓ Basic routing</p>
        </div>
        <div className="mt-6 p-3 bg-blue-50 rounded border border-blue-200">
          <p className="text-blue-800 text-sm">
            Next step: Configure your Convex environment variables in <code className="bg-blue-100 px-1 rounded">.env.local</code>
          </p>
        </div>
      </div>
    </div>
  );
}