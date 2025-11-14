import { useState } from 'react';
import Head from 'next/head';
import BrowserWindow from '../components/BrowserWindow';
import YouTubePlayer from '../components/YouTubePlayer';

export default function Home() {
  const [activeTab, setActiveTab] = useState('browser');

  const tabs = [
    { id: 'browser', name: 'Web Browser', icon: '🌐' },
    { id: 'youtube', name: 'YouTube Player', icon: '📺' },
    { id: 'about', name: 'About', icon: 'ℹ️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600">
      <Head>
        <title>LightBrowse - Lightweight Browser</title>
        <meta name="description" content="Lightweight web browser for old computers" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-2xl">🌐</span>
            </div>
            <h1 className="text-4xl font-bold text-white">LightBrowse</h1>
          </div>
          <p className="text-white/90 text-lg">
            Optimized for Windows XP and low-spec computers
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-6xl mx-auto mb-6">
          <div className="flex space-x-1 bg-white/20 backdrop-blur-sm rounded-xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-medium">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'browser' && (
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <BrowserWindow />
            </div>
          )}

          {activeTab === 'youtube' && (
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <YouTubePlayer />
            </div>
          )}

          {activeTab === 'about' && (
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About LightBrowse</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  LightBrowse is a lightweight web browser designed specifically for older computers 
                  running Windows XP with limited resources (2GB RAM or less).
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">⚡ Features</h3>
                    <ul className="text-sm space-y-1">
                      <li>• Built-in CORS proxy for compatibility</li>
                      <li>• Lightweight YouTube player</li>
                      <li>• Quick access to popular sites</li>
                      <li>• Minimal memory usage</li>
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">💻 System Requirements</h3>
                    <ul className="text-sm space-y-1">
                      <li>• Windows XP or newer</li>
                      <li>• 2GB RAM (or less)</li>
                      <li>• Modern web browser</li>
                      <li>• Internet connection</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}