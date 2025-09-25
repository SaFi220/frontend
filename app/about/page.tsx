import { Heart, Coffee, Star, Users, Shield, Download } from 'lucide-react';
import Link from 'next/link'; // Correct import for Next.js Link
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  const blogPosts = [
    {
      title: "Why We Built VideoGrab",
      date: "December 15, 2024",
      excerpt: "Our is mission to make video downloading simple, fast, and accessible for everyone.",
      content: "We noticed that most video downloaders were either too complicated, filled with ads, or didn't support multiple platforms. VideoGrab was born from the idea that downloading videos should be as simple as pasting a URL."
    },
    {
      title: "Supporting Multiple Platforms",
      date: "December 10, 2024", 
      excerpt: "How we expanded from YouTube to support Twitch, Instagram, TikTok, and Kick.",
      content: "Each platform has its unique challenges. We've worked hard to ensure consistent quality and reliability across all supported platforms while maintaining our commitment to user privacy."
    },
    {
      title: "Privacy & Security First",
      date: "December 5, 2024",
      excerpt: "Our commitment to keeping your data safe and private.",
      content: "Unlike many other services, we don't store your URLs, track your downloads, or collect personal information. Your privacy is our priority."
    }
  ];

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
            
            <div className="flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                Downloader
              </Link>
              <Link href="/about" className="text-blue-600 font-medium">
                About
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            About
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              VideoGrab
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Making video downloading simple, fast, and accessible for everyone
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="border-0 bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                For Everyone
              </h3>
              <p className="text-gray-600">
                Simple and intuitive interface that anyone can use without technical knowledge
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-8 text-center">
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Privacy First
              </h3>
              <p className="text-gray-600">
                No tracking, no data collection, no storage of your personal information
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-8 text-center">
              <Star className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Always Free
              </h3>
              <p className="text-gray-600">
                Core features remain free forever, powered by community support
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Blog Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Latest Updates
          </h2>
          <div className="space-y-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="border-0 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-2xl text-gray-900">{post.title}</CardTitle>
                    <span className="text-sm text-gray-500 whitespace-nowrap ml-4">{post.date}</span>
                  </div>
                  <p className="text-lg text-gray-600 mt-2">{post.excerpt}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{post.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Donation Section */}
        <Card className="border-0 bg-gradient-to-r from-pink-50 to-purple-50 shadow-xl">
          <CardContent className="p-12 text-center">
            <Heart className="h-16 w-16 text-pink-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Support VideoGrab
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Help us keep VideoGrab free and ad-free for everyone. Your support helps us maintain servers, 
              add new features, and support more platforms.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="h-14 px-8 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Coffee className="h-5 w-5 mr-2" />
                Buy us a Coffee
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 border-2 border-purple-300 text-purple-700 hover:bg-purple-50 font-semibold rounded-xl transition-all duration-200"
              >
                <Heart className="h-5 w-5 mr-2" />
                One-time Donation
              </Button>
            </div>
            
            <p className="text-sm text-gray-500 mt-6">
              Every contribution, no matter how small, helps us continue our mission
            </p>
          </CardContent>
        </Card>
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

export default About;
