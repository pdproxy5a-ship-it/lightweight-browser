import { useState } from 'react';

export default function YouTubePlayer() {
  const [videoUrl, setVideoUrl] = useState('');
  const [videoId, setVideoId] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  const extractVideoId = (url) => {
    // Extract YouTube video ID from various URL formats
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const handlePlayVideo = () => {
    const id = extractVideoId(videoUrl);
    if (id) {
      setVideoId(id);
      setIsPlaying(true);
    } else {
      alert('Please enter a valid YouTube URL');
    }
  };

  const popularVideos = [
    {
      id: 'dQw4w9WgXcQ',
      title: 'Never Gonna Give You Up',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg'
    },
    {
      id: 'kJQP7kiw5Fk',
      title: 'Despacito',
      thumbnail: 'https://img.youtube.com/vi/kJQP7kiw5Fk/hqdefault.jpg'
    },
    {
      id: '9bZkp7q19f0',
      title: 'Gangnam Style',
      thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg'
    },
    {
      id: 'JGwWNGJdvx8',
      title: 'Shape of You',
      thumbnail: 'https://img.youtube.com/vi/JGwWNGJdvx8/hqdefault.jpg'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="text-red-500 mr-2">📺</span>
        YouTube Player
      </h2>

      {/* Video URL Input */}
      <div className="mb-6">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Paste YouTube URL here..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
          <button
            onClick={handlePlayVideo}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors font-semibold"
          >
            Play
          </button>
        </div>
        <p className="text-sm text-gray-600">
          Example: https://www.youtube.com/watch?v=VIDEO_ID
        </p>
      </div>

      {/* Video Player */}
      {isPlaying && videoId && (
        <div className="mb-6">
          <div className="relative pb-[56.25%] h-0 mb-4"> {/* 16:9 aspect ratio */}
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-md"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="YouTube video player"
            />
          </div>
          <button
            onClick={() => setIsPlaying(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            Close Player
          </button>
        </div>
      )}

      {/* Popular Videos */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Popular Videos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {popularVideos.map((video) => (
            <div
              key={video.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                setVideoUrl(`https://www.youtube.com/watch?v=${video.id}`);
                setVideoId(video.id);
                setIsPlaying(true);
              }}
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <span className="text-white text-lg">▶</span>
                  </div>
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-medium text-gray-800 text-sm line-clamp-2">
                  {video.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube Tips */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h4 className="font-semibold text-yellow-800 mb-2">💡 Tips for Better Performance</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Use 480p or 720p quality for smoother playback on slow connections</li>
          <li>• Close other tabs to free up memory</li>
          <li>• Pause video when not watching to save bandwidth</li>
          <li>• Use the popular videos section for quick access</li>
        </ul>
      </div>
    </div>
  );
}