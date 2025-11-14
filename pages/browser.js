import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Browser() {
  const router = useRouter();
  const [currentUrl, setCurrentUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (router.isReady) {
      const { url } = router.query;
      if (url) {
        setCurrentUrl(decodeURIComponent(url));
      } else {
        setCurrentUrl('https://www.google.com');
      }
    }
  }, [router.isReady, router.query]);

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
    window.history.back();
  };

  const handleForward = () => {
    window.history.forward();
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleHome = () => {
    router.push('/');
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Head>
        <title>LightBrowse - Web Browser</title>
      </Head>

      {/* Browser Navigation Bar */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-3">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <button
              onClick={handleBack}
              className="p-2 rounded hover:bg-gray-200 transition-colors"
              title="Back"
            >
              ←
            </button>
            <button
              onClick={handleForward}
              className="p-2 rounded hover:bg-gray-200 transition-colors"
              title="Forward"
            >
              →
            </button>
            <button
              onClick={handleRefresh}
              className="p-2 rounded hover:bg-gray-200 transition-colors"
              title="Refresh"
            >
              ↻
            </button>
            <button
              onClick={handleHome}
              className="p-2 rounded hover:bg-gray-200 transition-colors"
              title="Home"
            >
              🏠
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateToUrl(currentUrl);
            }}
            className="flex-1 flex"
          >
            <input
              type="text"
              value={currentUrl}
              onChange={(e) => setCurrentUrl(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter website URL..."
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors"
            >
              Go
            </button>
          </form>
        </div>
      </div>

      {/* Browser Content */}
      <div className="flex-1">
        {error ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">😵</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Unable to load page</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                onClick={() => navigateToUrl('https://www.google.com')}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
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
              setError('Failed to load the webpage');
              setIsLoading(false);
            }}
            title="Web Browser"
          />
        )}

        {isLoading && !error && (
          <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading {currentUrl}...</p>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="bg-gray-800 text-white text-sm px-4 py-1 flex justify-between">
        <span>LightBrowse</span>
        <span>{currentUrl}</span>
      </div>
    </div>
  );
}