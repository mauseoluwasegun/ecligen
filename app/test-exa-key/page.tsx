export default function EXAAPITestPage() {
  return (
    <div className=\"min-h-screen flex items-center justify-center bg-gray-50\">
      <div className=\"p-8 bg-white border border-gray-200 rounded-lg shadow-sm max-w-2xl w-full\">
        <h1 className=\"text-2xl font-bold text-gray-800 mb-6\">🔑 EXA API Key Test</h1>
        
        <div className=\"space-y-6\">
          {/* Current Issue */}
          <div className=\"p-4 bg-red-50 border border-red-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-red-800 mb-2\">❌ Current Issue</h2>
            <div className=\"space-y-2 text-sm text-red-700\">
              <p><strong>Error:</strong> \"invalid x-api-key\"</p>
              <p><strong>Cause:</strong> Your current EXA API key is invalid or expired</p>
            </div>
          </div>

          {/* Solution Steps */}
          <div className=\"p-4 bg-blue-50 border border-blue-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-blue-800 mb-2\">🛠️ How to Fix</h2>
            <div className=\"space-y-3 text-sm text-blue-700\">
              <div className=\"flex items-start gap-2\">
                <span className=\"font-bold\">1.</span>
                <div>
                  <p><strong>Get a new API key:</strong></p>
                  <p>• Go to <a href=\"https://dashboard.exa.ai/\" target=\"_blank\" className=\"underline hover:text-blue-900\">https://dashboard.exa.ai/</a></p>
                  <p>• Click \"API Keys\" in the sidebar</p>
                  <p>• Click \"Create API Key\"</p>
                  <p>• Copy your new API key</p>
                </div>
              </div>
              
              <div className=\"flex items-start gap-2\">
                <span className=\"font-bold\">2.</span>
                <div>
                  <p><strong>Update your .env.local file:</strong></p>
                  <p>• Replace <code className=\"bg-blue-100 px-1 rounded text-xs\">your_new_exa_api_key_here</code></p>
                  <p>• With your actual API key from step 1</p>
                </div>
              </div>
              
              <div className=\"flex items-start gap-2\">
                <span className=\"font-bold\">3.</span>
                <div>
                  <p><strong>Restart your development server:</strong></p>
                  <p>• Stop the server (Ctrl+C)</p>
                  <p>• Run <code className=\"bg-blue-100 px-1 rounded text-xs\">npm run dev</code> again</p>
                </div>
              </div>
            </div>
          </div>

          {/* Example */}
          <div className=\"p-4 bg-green-50 border border-green-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-green-800 mb-2\">📝 Example .env.local Entry</h2>
            <div className=\"bg-green-100 p-3 rounded border font-mono text-sm text-green-800\">
              <p># Replace with your actual key from https://dashboard.exa.ai/</p>
              <p>EXA_API_KEY=exa_1234567890abcdef...</p>
            </div>
          </div>

          {/* Test Instructions */}
          <div className=\"p-4 bg-purple-50 border border-purple-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-purple-800 mb-2\">🧪 After Fixing</h2>
            <div className=\"space-y-2 text-sm text-purple-700\">
              <p><strong>Test web search by asking:</strong></p>
              <ul className=\"list-disc list-inside ml-4 space-y-1\">
                <li>\"Search for latest tech news\"</li>
                <li>\"What's happening in AI today?\"</li>
                <li>\"Find recent articles about web development\"</li>
              </ul>
            </div>
          </div>

          {/* Navigation */}
          <div className=\"flex gap-4\">
            <a 
              href=\"/\" 
              className=\"flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors\"
            >
              Test Web Search in Chat
            </a>
            <a 
              href=\"https://dashboard.exa.ai/\" 
              target=\"_blank\"
              className=\"flex-1 text-center px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors\"
            >
              Get EXA API Key
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}export default function EXAAPITestPage() {
  return (
    <div className=\"min-h-screen flex items-center justify-center bg-gray-50\">
      <div className=\"p-8 bg-white border border-gray-200 rounded-lg shadow-sm max-w-2xl w-full\">
        <h1 className=\"text-2xl font-bold text-gray-800 mb-6\">🔑 EXA API Key Test</h1>
        
        <div className=\"space-y-6\">
          {/* Current Issue */}
          <div className=\"p-4 bg-red-50 border border-red-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-red-800 mb-2\">❌ Current Issue</h2>
            <div className=\"space-y-2 text-sm text-red-700\">
              <p><strong>Error:</strong> \"invalid x-api-key\"</p>
              <p><strong>Cause:</strong> Your current EXA API key is invalid or expired</p>
            </div>
          </div>

          {/* Solution Steps */}
          <div className=\"p-4 bg-blue-50 border border-blue-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-blue-800 mb-2\">🛠️ How to Fix</h2>
            <div className=\"space-y-3 text-sm text-blue-700\">
              <div className=\"flex items-start gap-2\">
                <span className=\"font-bold\">1.</span>
                <div>
                  <p><strong>Get a new API key:</strong></p>
                  <p>• Go to <a href=\"https://dashboard.exa.ai/\" target=\"_blank\" className=\"underline hover:text-blue-900\">https://dashboard.exa.ai/</a></p>
                  <p>• Click \"API Keys\" in the sidebar</p>
                  <p>• Click \"Create API Key\"</p>
                  <p>• Copy your new API key</p>
                </div>
              </div>
              
              <div className=\"flex items-start gap-2\">
                <span className=\"font-bold\">2.</span>
                <div>
                  <p><strong>Update your .env.local file:</strong></p>
                  <p>• Replace <code className=\"bg-blue-100 px-1 rounded text-xs\">your_new_exa_api_key_here</code></p>
                  <p>• With your actual API key from step 1</p>
                </div>
              </div>
              
              <div className=\"flex items-start gap-2\">
                <span className=\"font-bold\">3.</span>
                <div>
                  <p><strong>Restart your development server:</strong></p>
                  <p>• Stop the server (Ctrl+C)</p>
                  <p>• Run <code className=\"bg-blue-100 px-1 rounded text-xs\">npm run dev</code> again</p>
                </div>
              </div>
            </div>
          </div>

          {/* Example */}
          <div className=\"p-4 bg-green-50 border border-green-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-green-800 mb-2\">📝 Example .env.local Entry</h2>
            <div className=\"bg-green-100 p-3 rounded border font-mono text-sm text-green-800\">
              <p># Replace with your actual key from https://dashboard.exa.ai/</p>
              <p>EXA_API_KEY=exa_1234567890abcdef...</p>
            </div>
          </div>

          {/* Test Instructions */}
          <div className=\"p-4 bg-purple-50 border border-purple-200 rounded-lg\">
            <h2 className=\"text-lg font-semibold text-purple-800 mb-2\">🧪 After Fixing</h2>
            <div className=\"space-y-2 text-sm text-purple-700\">
              <p><strong>Test web search by asking:</strong></p>
              <ul className=\"list-disc list-inside ml-4 space-y-1\">
                <li>\"Search for latest tech news\"</li>
                <li>\"What's happening in AI today?\"</li>
                <li>\"Find recent articles about web development\"</li>
              </ul>
            </div>
          </div>

          {/* Navigation */}
          <div className=\"flex gap-4\">
            <a 
              href=\"/\" 
              className=\"flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors\"
            >
              Test Web Search in Chat
            </a>
            <a 
              href=\"https://dashboard.exa.ai/\" 
              target=\"_blank\"
              className=\"flex-1 text-center px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors\"
            >
              Get EXA API Key
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}