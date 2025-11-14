import { useState } from 'react';

export default function BrowserWindow({ initialUrl = 'https://www.google.com' }) {
  const [currentUrl, setCurrentUrl] = useState(initialUrl);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const navigateToUrl = (url) => {
    if (url.trim()) {
      let targetUrl = url;
      if (!url.startsWith('http')) {
        targetUrl = `https://${url}`;
      }
      setCurrentUrl(targetUrl);
      setError('');
      setIsLoading(true);
    }
  };

  const handleBack = () => {
    // In a real implementation, you'd manage history state
    window.history.back();
  };

  const handleForward = () => {
    window.history.forward();
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const quickActions = [
    { name: 'Google', url: 'https://www.google.com', icon: '🔍' },
    { name: 'YouTube', url: 'https://www.youtube.com', icon: '📺' },
    { name: 'Wikipedia', url: 'https://www.wikipedia.org', icon: '📚' },
    { name: 'Gmail', url: 'https://mail.google.com', icon: '✉️' },
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-gray-200">
      {/* Browser Controls */}
      <div className="bg-gray-800 text-white p-3 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleBack}
              className="p-2 rounded hover:bg-gray-700 transition-colors"
              title="Back"
            >
              ←
            </button>
            <button
              onClick={handleForward}
              className="p-2 rounded hover:bg-gray-700 transition-colors"
              title="Forward"
            >
              →
            </button>
            <button
              onClick={handleRefresh}
              className="p-2 rounded hover:bg-gray-700 transition-colors"
              title="Refresh"
            >
              ↻
            </button>
          </div>

          <div className="flex-1 mx-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                navigateToUrl(formData.get('url'));
              }}
            >
              <input
                type="text"
                name="url"
                defaultValue={currentUrl}
                className="w-full px-3 py-1 rounded text-black text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter website URL..."
              />
            </form>
          </div>

          <div className="text-sm opacity-75">
            LightBrowse
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-100 p-2 border-b border-gray-200">
        <div className="flex space-x-2 overflow-x-auto">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => navigateToUrl(action.url)}
              className="flex items-center space-x-1 bg-white px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 transition-colors whitespace-nowrap text-sm"
            >
              <span>{action.icon}</span>
              <span>{action.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Browser Content */}
      <div className="flex-1 relative">
        {error ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-4">
              <div className="text-4xl mb-2">🌐</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Unable to load page</h3>
              <p className="text-gray-600 text-sm mb-4">{error}</p>
              <button
                onClick={() => navigateToUrl('https://www.google.com')}
                className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
              >
                Go to Google
              </button>
            </div>
          </div>
        ) : (
          <iframe
            src={`/api/proxy?url=${encodeURIComponent(currentUrl)}`}
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setError('Failed to load the webpage. The site might be blocking our proxy.');
              setIsLoading(false);
            }}
            title="Web Browser"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        )}

        {isLoading && !error && (
          <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
              <p className="text-gray-600 text-sm">Loading {currentUrl}...</p>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="bg-gray-100 border-t border-gray-200 px-3 py-1 text-xs text-gray-600">
        <div className="flex justify-between">
          <span>Ready</span>
          <span>{currentUrl}</span>
        </div>
      </div>
    </div>
  );
}