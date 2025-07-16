import { useState } from "react";
import { Play, Pause } from "lucide-react";

interface EventVideo {
  id: number;
  title: string;
  date: string;
  location: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
}

// Placeholder data structure for events
const eventVideos: EventVideo[] = [
  {
    id: 1,
    title: "Isaiah Bradshaw: 40 Days & 40 Nights",
    date: "2024-03-15",
    location: "Documentary",
    thumbnailUrl: "https://img.youtube.com/vi/f92yNmmvgUk/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=f92yNmmvgUk&ab_channel=TheThirdPlace",
    description: "Documentary exploring the artistic journey of Isaiah Bradshaw as he drops his first ever EP and does his first show with a live band"
  },
  {
    id: 2,
    title: "Studio Session Highlights",
    date: "2024-02-28",
    location: "Recording Studio",
    thumbnailUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
    videoUrl: "#",
    description: "Behind the scenes of our latest collaborative recording session"
  },
  {
    id: 3,
    title: "Community Showcase",
    date: "2024-01-20",
    location: "Community Center",
    thumbnailUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
    videoUrl: "#",
    description: "Bringing music to the community with local artists and friends"
  },
  {
    id: 4,
    title: "Festival Performance",
    date: "2023-12-10",
    location: "Music Festival",
    thumbnailUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
    videoUrl: "#",
    description: "High-energy performance at the annual music festival"
  }
];

export default function EventRecapSection() {
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="events" className="pt-32 pb-20 bg-dark-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 text-gray-400">Press</h2>
          <p className="text-gray-400 text-xl mb-4">Media Coverage & Features</p>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover where CHNL301 artists have been featured in documentaries, interviews, and media showcases highlighting their creative journeys and musical contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {eventVideos.map((video) => (
            <div 
              key={video.id}
              className="bg-dark-secondary rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              onMouseEnter={() => setHoveredVideo(video.id)}
              onMouseLeave={() => setHoveredVideo(null)}
            >
              <div className="relative group">
                <img 
                  src={video.thumbnailUrl} 
                  alt={video.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Play button overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-spotify-green text-black rounded-full p-4 hover:bg-yellow-300 transition-colors duration-200">
                    <Play className="h-8 w-8" />
                  </button>
                </div>

                {/* Date badge */}
                <div className="absolute top-4 left-4 bg-dark-primary bg-opacity-90 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {formatDate(video.date)}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{video.title}</h3>
                <p className="text-spotify-green text-sm font-medium mb-3">{video.location}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon message */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">
            More event videos coming soon! Follow us on social media to stay updated on upcoming shows.
          </p>
        </div>
      </div>
    </section>
  );
}