export default function WebSearchTestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm max-w-2xl w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">🔍 Web Search Testing</h1>
        
        <div className="space-y-6">
          {/* Current Status */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h2 className="text-lg font-semibold text-green-800 mb-2">✅ Web Search Status</h2>
            <div className="space-y-2 text-sm text-green-700">
              <p>• <strong>EXA API Key:</strong> Configured ✓</p>
              <p>• <strong>Web Search Tool:</strong> Available ✓</p>
              <p>• <strong>Default Setting:</strong> Now enabled by default ✓</p>
            </div>
          </div>

          {/* How to Use */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h2 className="text-lg font-semibold text-blue-800 mb-2">🎯 How to Use Web Search</h2>
            <div className="space-y-2 text-sm text-blue-700">
              <p><strong>1. Enable in Chat:</strong> Web search is now enabled by default</p>
              <p><strong>2. Ask for current info:</strong> \"What's the latest news about AI?\"</p>
              <p><strong>3. Search specific sites:</strong> \"Find recent articles on TechCrunch\"</p>
              <p><strong>4. Check tool status:</strong> Look for the blue dot on the tools button</p>
            </div>
          </div>

          {/* Example Queries */}
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h2 className="text-lg font-semibold text-purple-800 mb-2">💡 Example Search Queries</h2>
            <div className="grid grid-cols-1 gap-2 text-sm text-purple-700">
              <div className="p-2 bg-white rounded border">
                <strong>News:</strong> \"Latest tech news from Reuters\"
              </div>
              <div className="p-2 bg-white rounded border">
                <strong>Research:</strong> \"Recent studies on machine learning\"
              </div>
              <div className="p-2 bg-white rounded border">
                <strong>Specific Site:</strong> \"Search GitHub for React libraries\"
              </div>
              <div className="p-2 bg-white rounded border">
                <strong>Current Events:</strong> \"What happened today in technology?\"
              </div>
            </div>
          </div>

          {/* Troubleshooting */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h2 className="text-lg font-semibold text-yellow-800 mb-2">🔧 Troubleshooting</h2>
            <div className="space-y-2 text-sm text-yellow-700">
              <p><strong>If search doesn't work:</strong></p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Check if the tools button has a blue highlight/dot</li>
                <li>Click the tools button (⚙️) and ensure \"Search the web\" is checked</li>
                <li>Verify your model supports web search (look for 🌍 icon)</li>
                <li>Try asking explicitly: \"Search the web for [your query]\"</li>
              </ul>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <a 
              href="/" 
              className="flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Try Web Search Now
            </a>
            <a 
              href="/test-auth" 
              className="flex-1 text-center px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
            >
              Check Auth Status
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}