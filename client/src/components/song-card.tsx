import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import type { Song } from "@shared/schema";

interface SongCardProps {
  song: Song;
}

// Function to extract YouTube video ID from URL (including Shorts)
function getYouTubeVideoId(url: string): string | null {
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|shorts\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

// Function to check if URL is a YouTube Short
function isYouTubeShort(url: string): boolean {
  return url.includes('/shorts/');
}

export default function SongCard({ song }: SongCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const youtubeVideoId = song.youtubeUrl ? getYouTubeVideoId(song.youtubeUrl) : null;
  const isShort = song.youtubeUrl ? isYouTubeShort(song.youtubeUrl) : false;

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    // In a real app, you would integrate with an audio player here
  };

  return (
    <div className={`bg-dark-secondary rounded-xl overflow-hidden hover:bg-dark-tertiary transition-colors group ${isShort ? 'h-full' : 'relative'}`}>
      {youtubeVideoId ? (
        <>
          <div 
            className={`w-full ${isShort ? 'h-full' : 'aspect-video p-4 pb-2'} overflow-hidden`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${youtubeVideoId}${song.title === 'Coffee In The Hills' ? '?start=18' : ''}${isHovered ? '&autoplay=1&mute=1' : ''}`}
              title={`${song.title} - YouTube video`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className={`${isShort ? 'w-full h-full rounded-xl' : 'rounded-lg'}`}
            />
          </div>
          {!isShort && (
            <div className="p-4 pt-2">
              <a 
                href={song.spotifyUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full aspect-square rounded-full overflow-hidden hover:opacity-90 transition-opacity group/record relative"
              >
                <div className="relative w-full h-full">
                  {/* Record background with grooves */}
                  <div className="absolute inset-0 bg-black rounded-full">
                    <div className="absolute inset-4 border border-gray-600 rounded-full opacity-30"></div>
                    <div className="absolute inset-8 border border-gray-600 rounded-full opacity-20"></div>
                    <div className="absolute inset-12 border border-gray-600 rounded-full opacity-10"></div>
                  </div>
                  
                  {/* Album artwork in center */}
                  <div className="absolute inset-1/4 rounded-full overflow-hidden">
                    <img 
                      src="/IMG_1148_1750235625689.jpeg" 
                      alt={`${song.title} Album Cover`} 
                      className="w-full h-full object-cover group-hover/record:animate-spin-record transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Center hole */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gray-800 rounded-full border border-gray-600"></div>
                </div>
              </a>
            </div>
          )}
        </>
      ) : (
        <>
          <img 
            src={song.artworkUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'} 
            alt={`${song.title} artwork`} 
            className="w-full aspect-square rounded-lg mb-4" 
          />
          <h4 className="font-semibold mb-2">{song.title}</h4>
          <p className="text-muted text-sm mb-4">{song.duration}</p>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              className="bg-spotify-green text-black p-2 rounded-full hover:scale-110 transition-transform"
              onClick={handlePlayToggle}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <a 
              href={song.spotifyUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-spotify-green hover:underline text-sm flex items-center"
            >
              <SiSpotify className="mr-1 h-4 w-4" />
              Listen on Spotify
            </a>
          </div>
        </>
      )}
    </div>
  );
}
