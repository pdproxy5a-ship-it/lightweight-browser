import { useState } from 'react';

export default function Navigation({ onUrlChange, currentUrl }) {
  const [urlInput, setUrlInput] = useState(currentUrl || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (urlInput.trim()) {
      onUrlChange(urlInput);
    }
  };

  const quickLinks = [
    { name: 'Google', url: 'https://www.google.com', icon: '🔍', color: 'bg-blue-500' },
    { name: 'YouTube', url: 'https://www.youtube.com', icon: '📺', color: 'bg-red-500' },
    { name: 'Wikipedia', url: 'https://www.wikipedia.org', icon: '📚', color: 'bg-gray-500' },
    { name: 'Gmail', url: 'https://mail.google.com', icon: '✉️', color: 'bg-green-500' },
    { name: 'GitHub', url: 'https://github.com', icon: '💻', color: 'bg-purple-500' },
    { name: 'Reddit', url: 'https://old.reddit.com', icon: '👥', color: 'bg-orange-500' },
  ];

  const browserHistory = [
    { name: 'Back', action: 'back', icon: '←' },
    { name: 'Forward', action: 'forward', icon: '→' },
    { name: 'Refresh', action: 'refresh', icon: '↻' },
    { name: 'Home', action: 'home', icon: '🏠' },
  ];

  return (
    <div className="bg-white shadow-lg border-b border-gray-200">
      {/* Main Navigation Bar */}
      <div className="p-3">
        <div className="flex items-center space-x-3">
          {/* Browser Controls */}
          <div className="flex space-x-1">
            {browserHistory.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  if (item.action === 'home') {
                    onUrlChange('https://www.google.com');
                  } else {
                    // For back/forward/refresh, we'd need to manage browser history
                    window[item.action]?.();
                  }
                }}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-sm"
                title={item.name}
              >
                {item.icon}
              </button>
            ))}
          </div>

          {/* URL Bar */}
          <form onSubmit={handleSubmit} className="flex-1 flex">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="Enter website URL or search terms..."
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Go
            </button>
          </form>

          {/* Browser Info */}
          <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            LightBrowse
          </div>
        </div>
      </div>

      {/* Quick Links Bar */}
      <div className="bg-gray-50 border-t border-gray-200 px-3 py-2">
        <div className="flex space-x-2 overflow-x-auto">
          {quickLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => onUrlChange(link.url)}
              className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:shadow-md transition-all hover:scale-105 min-w-0 flex-shrink-0"
            >
              <div className={`w-6 h-6 rounded-full ${link.color} flex items-center justify-center text-white text-xs`}>
                {link.icon}
              </div>
              <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                {link.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Shortcuts */}
      <div className="bg-blue-50 border-t border-blue-200 px-3 py-2">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { term: 'Weather', icon: '🌤️' },
            { term: 'News', icon: '📰' },
            { term: 'Maps', icon: '🗺️' },
            { term: 'Sports', icon: '⚽' },
            { term: 'Movies', icon: '🎬' },
            { term: 'Music', icon: '🎵' },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => {
                const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(item.term)}`;
                onUrlChange(searchUrl);
              }}
              className="flex items-center space-x-2 bg-white px-3 py-1 rounded border border-blue-200 hover:bg-blue-100 transition-colors text-sm whitespace-nowrap flex-shrink-0"
            >
              <span>{item.icon}</span>
              <span className="text-blue-700">{item.term}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}