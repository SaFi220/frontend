// app/page.tsx
'use client'; // This directive is crucial for client-side components in Next.js App Router

import { useState } from 'react';
import { Youtube, Twitch, Instagram, Download, Play, Star, Shield, Zap,Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { platform } from 'os';
import { saveAs } from 'file-saver';

const Index = () => {
  const [url, setUrl] = useState('');
  const [activeTab, setActiveTab] = useState('youtube');
  const [format, setFormat] = useState('mp4-1080p');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const platforms = [
    { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'text-red-500', bgColor: 'bg-red-50' },
    { id: 'twitch', name: 'Twitch', icon: Twitch, color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'text-pink-500', bgColor: 'bg-pink-50' },
    { id: 'tiktok', name: 'TikTok', icon: Play, color: 'text-black', bgColor: 'bg-gray-50' },
    { id: 'kick', name: 'Kick', icon: Zap, color: 'text-green-500', bgColor: 'bg-green-50' },
  ];

  const mp4Formats = [
    { value: 'mp4-1080p', label: 'Full HD (1080p)' }, 
  ];

  const mp3Formats = [
    { value: 'mp3-320', label: '320 kbps' },
    { value: 'mp3-256', label: '256 kbps' },
    { value: 'mp3-192', label: '192 kbps' },
    { value: 'mp3-128', label: '128 kbps' },
  ];

  const features = [
    {
      icon: Download,
      title: 'Fast Downloads',
      description: 'Download videos in seconds with our optimized servers'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your privacy is protected. No data stored or tracked'
    },
    {
      icon: Star,
      title: 'High Quality',
      description: 'Support for HD, 4K and multiple format options'
    }
  ];
  var site = "";
  var port = 0;


const handleDownload = async () => {
  setMessage('');
  setError('');
  setLoading(true); // Start loading

  if (!url.trim()) {
    setError("Please enter a URL!");
    setLoading(false);
    return;
  }

  let isValidUrl = false;
  try {
    const urlObj = new URL(url);
    if (urlObj.protocol === 'http:' || urlObj.protocol === 'https:') {
      isValidUrl = true;
    } else {
      setError("Invalid URL protocol. Must be http:// or https://");
      setLoading(false);
      return;
    }
  } catch (e) {
    setError("Invalid URL format. Please enter a complete and valid URL.");
    console.error("URL validation error:", e);
    setLoading(false);
    return;
  }

  if (!format) {
    setError("Please select a download format");
    setLoading(false);
    return;
  }

  try {
    const dataToSend = {
      url,
      format,
      platform: platforms.find(p => p.id === activeTab)?.name || 'Unknown',
    };

    console.log("Starting download:", dataToSend);

    if(platforms.find(p => p.id === activeTab)?.name === "YouTube") {
      site = 'http://localhost:5000/youtube';
      port = 5000;
    } else if(platforms.find(p => p.id === activeTab)?.name === "Twitch") {
      site = 'http://localhost:5002/twitch';
      port = 5002;
    } else if(platforms.find(p => p.id === activeTab)?.name === "Instagram") {
      site = 'http://localhost:5003/instagram';
      port = 5003;
    } else if(platforms.find(p => p.id === activeTab)?.name === "TikTok") {
      site = 'http://localhost:5004/tiktok';
      port = 5004;
    } else if(platforms.find(p => p.id === activeTab)?.name === "Kick") {
      site = 'http://localhost:5005/kick';
      port = 5005;
    }

    const response = await fetch(site, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataToSend),
    });

    if (!response.ok) {
      const errorData = await response.json();
      setError(errorData.error || "Failed to start download.");
      setLoading(false);
      return;
    }

    const respData = await response.json();
    const filename = respData.filename;
    if (!filename) {
      setError("No filename received from server.");
      setLoading(false);
      return;
    }

    const downloadUrl = `http://localhost:${port}/downloads/${encodeURIComponent(filename)}`;
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = filename; 
    document.body.appendChild(a);
    a.click();
    a.remove();

    setMessage(`Download started: ${filename}`);
    setLoading(false); // Stop loading

    try {
      const notifyResponse = await fetch('http://localhost:5001/cleaner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({status: "completed" }),
      });

      if (!notifyResponse.ok) {
        console.warn("Server did not accept download completion notification.");
      } else {
        console.log("Server notified of download completion.");
      }
    } catch (notifyErr) {
      console.error("Failed to notify server about download completion", notifyErr);
    }

  } catch (err) {
    setError("Network error or download failed.");
    console.error(err);
    setLoading(false);

    await fetch('http://localhost:5001/cleaner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({status: "failed"}),
    }).catch(e => console.error("Failed to notify server about failed download:", e));
  }
};



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Download className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                VideoGrab
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-1">
              {platforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setActiveTab(platform.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeTab === platform.id
                        ? `${platform.bgColor} ${platform.color} shadow-sm`
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{platform.name}</span>
                  </button>
                );
              })}
              <a
                href="/about"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200 ml-4"
              >
                <span className="font-medium">About</span>
              </a>
            </div>

            <div className="md:hidden">
              <select
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {platforms.map((platform) => (
                  <option key={platform.id} value={platform.id}>
                    {platform.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </nav>


      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="text-center mb-16">
          {/* Main Headline */}
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium mb-6 animate-fade-in">
              <Shield className="h-7 w-6 mr-4" />
              <h1 className='text-xl md:text-2xl'>No Ads • No Viruses • No Problems</h1>
              </div>
              <div>
              <a
              href="#"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Heart className="h-5 w-5 mr-2" />
              Donate Here
            </a>
            </div>
            <h1 className="text-4xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in">
              Download Videos Ad Free
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                From Any Platform
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in">
              Fast, secure, and completely ad free video downloads with support for HD, 4K, and audio formats
            </p>
          </div>

          {/* Support Section */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8 mb-12 max-w-3xl mx-auto animate-fade-in">
            <div className="flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-red-500 mr-2" />
              <span className="text-lg font-semibold text-gray-800">Keep VideoGrab Free</span>
            </div>
            <p className="text-gray-600 mb-6">
              Help us maintain this service without ads or subscriptions
            </p>
            <a
              href="#"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Heart className="h-5 w-5 mr-2" />
              Donate Here
            </a>
          </div>
        </div>

        {/* Download Form */}
        <Card className="mb-16 shadow-xl border-0 bg-white/70 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="flex items-center justify-center space-x-3 text-2xl">
              {(() => {
                const currentPlatform = platforms.find(p => p.id === activeTab);
                const Icon = currentPlatform?.icon || Download;
                return (
                  <>
                    <Icon className={`h-8 w-8 ${currentPlatform?.color}`} />
                    <span>Download from {currentPlatform?.name}</span>
                  </>
                );
              })()}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* URL Input - Now at the top */}
            <Input
              type="url"
              placeholder={`Paste your ${platforms.find(p => p.id === activeTab)?.name} URL here...`}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full h-14 text-lg border-2 border-gray-200 focus:border-blue-500 rounded-xl"
            />

            {/* Format Selection and Download Button - Now below the input */}
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger className="w-full sm:w-64 h-14 text-lg">
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <div className="px-2 py-1.5 text-sm font-semibold text-gray-700 border-b border-gray-200">
                    MP4 - Video
                  </div>
                  {mp4Formats.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                  <div className="px-2 py-1.5 text-sm font-semibold text-gray-700 border-b border-gray-200 mt-2">
                    MP3 - Audio
                  </div>
                  {mp3Formats.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
  onClick={handleDownload}
  size="lg"
  disabled={loading} // Disable when loading
  className={`h-14 px-8 ${
    loading
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
  } text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 sm:ml-auto`}
>
  {loading ? (
    <>
      <svg
        className="animate-spin h-5 w-5 mr-2 text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        ></path>
      </svg>
      Preparing...
    </>
  ) : (
    <>
      <Download className="h-5 w-5 mr-2" />
      Download
    </>
  )}
</Button>

            </div>

            <div className="text-center text-sm text-gray-500">
              Supported formats: MP4, MP3, AVI, MOV • Quality: HD, 4K available
            </div>
          </CardContent>
        </Card>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-0 bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all duration-200 hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mb-4">
                    <Icon className="h-12 w-12 text-blue-600 mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Supported Platforms */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Supported Platforms
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <div
                  key={platform.id}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-2xl ${platform.bgColor} ${platform.color} shadow-sm hover:shadow-md transition-shadow duration-200`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="font-semibold text-lg">{platform.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Download className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold">VideoGrab</span>
          </div>
          <p className="text-gray-400 mb-6">
            Fast, free, and secure video downloads from your favorite platforms
          </p>
          <div className="text-sm text-gray-500">
            © 2024 VideoGrab. All rights reserved. • Privacy Policy • Terms of Service
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;