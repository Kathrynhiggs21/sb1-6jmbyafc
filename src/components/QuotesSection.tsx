import React from 'react';
import { QuoteCard } from './QuoteCard';
import { PlayCircle, ExternalLink, Calendar } from 'lucide-react';

const quotes = [
  {
    text: "Support for every journey.",
    tag: "Motivational" as const,
    isFavorite: true
  },
  {
    text: "Healing isn't linear — it's lived.",
    tag: "DBT" as const,
    hasNotification: true
  },
  {
    text: "You're allowed to go slow. Just don't stop.",
    tag: "ERP" as const
  }
];

const allMeditationVideos = [
  {
    title: "10-Minute Mindfulness Meditation for Beginners",
    thumbnail: "https://i.ytimg.com/vi/U9YKY7fdwyg/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=U9YKY7fdwyg",
    duration: "10:15"
  },
  {
    title: "15-Minute Guided Meditation for Stress & Anxiety Relief",
    thumbnail: "https://i.ytimg.com/vi/MIr3RsUWrdo/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=MIr3RsUWrdo",
    duration: "15:32"
  },
  {
    title: "Guided Meditation for Deep Sleep and Relaxation",
    thumbnail: "https://i.ytimg.com/vi/aEqlQvczMJQ/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=aEqlQvczMJQ",
    duration: "20:08"
  },
  {
    title: "5-Minute Morning Meditation to Start Your Day",
    thumbnail: "https://i.ytimg.com/vi/inpok4MKVLM/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=inpok4MKVLM",
    duration: "5:27"
  },
  {
    title: "Body Scan Meditation for Relaxation",
    thumbnail: "https://i.ytimg.com/vi/QS2yDmWk0vs/hqdefault.jpg", 
    url: "https://www.youtube.com/watch?v=QS2yDmWk0vs",
    duration: "12:47"
  },
  {
    title: "Loving-Kindness Meditation Practice",
    thumbnail: "https://i.ytimg.com/vi/sz-cNBAK7Qs/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=sz-cNBAK7Qs",
    duration: "9:52"
  },
  {
    title: "Meditation for Anxiety and Worry",
    thumbnail: "https://i.ytimg.com/vi/O-6f5wQXSu8/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=O-6f5wQXSu8", 
    duration: "18:23"
  }
];

export function QuotesSection() {
  // Get today's date and create a simple hash for deterministic selection
  const today = new Date();
  const dateString = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const dateHash = dateString.split('').reduce((hash, char) => hash + char.charCodeAt(0), 0);
  
  // Select 2 videos based on today's date
  const selectTodaysVideos = () => {
    const startIndex = dateHash % allMeditationVideos.length;
    const firstVideo = allMeditationVideos[startIndex];
    
    // Get second video (ensure different from first)
    const secondIndex = (startIndex + Math.floor(dateHash / 7) + 1) % allMeditationVideos.length;
    const secondVideo = allMeditationVideos[secondIndex];
    
    return [firstVideo, secondVideo];
  };
  
  const todaysMeditationVideos = selectTodaysVideos();
  
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Daily Inspiration</h2>
        
        {/* Quotes Section */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {quotes.map((quote) => (
            <QuoteCard key={quote.text} {...quote} />
          ))}
        </div>
        
        {/* Meditation Videos Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-gray-900 text-center mb-6">Daily Meditation</h3>
          <div className="flex items-center justify-center mb-4">
            <Calendar className="h-5 w-5 text-blue-600 mr-2" />
            <p className="text-sm text-gray-600">Today's featured meditations — refreshes daily</p>
          </div>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">
            Take a moment for yourself with these guided meditation videos. Regular practice can help reduce stress and improve mental clarity.
          </p>
          
          <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
            {todaysMeditationVideos.map((video) => (
              <a 
                key={video.title} 
                href={video.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group block bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="h-16 w-16 text-white" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-medium text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{video.title}</h4>
                  <div className="mt-3 flex items-center text-sm text-gray-500">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    <span>Watch on YouTube</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}