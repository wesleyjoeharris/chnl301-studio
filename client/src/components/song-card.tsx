import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2 } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import { useAudio } from "@/context/audio-context";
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
  // Completely block "Coffee In The Hills" from displaying anywhere except Ronnie Quest's section
  if (song.title === "Coffee In The Hills" && song.artistId !== 1) {
    return null;
  }

  const [isHovered, setIsHovered] = useState(false);
  const { currentTrack, isPlaying, playTrack, pauseTrack } = useAudio();
  const youtubeVideoId = song.youtubeUrl ? getYouTubeVideoId(song.youtubeUrl) : null;
  const isShort = song.youtubeUrl ? isYouTubeShort(song.youtubeUrl) : false;
  const isCurrentTrack = currentTrack?.id === song.id;
  const isCurrentlyPlaying = isCurrentTrack && isPlaying;

  const handlePlayToggle = async () => {
    if (isCurrentTrack) {
      if (isPlaying) {
        pauseTrack();
      } else {
        await playTrack(song);
      }
    } else {
      await playTrack(song);
    }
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
              src={`https://www.youtube.com/embed/${youtubeVideoId}${song.title === 'Coffee In The Hills' ? '?start=18' : ''}${isHovered ? '&autoplay=1' : ''}`}
              title={`${song.title} - YouTube video`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className={`${isShort ? 'w-full h-full rounded-xl' : 'rounded-lg'}`}
            />
          </div>
          {!isShort && song.artistId === 1 && (
            <div className="p-4 pt-2">
              <a 
                href={song.spotifyUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full aspect-square hover:opacity-90 transition-opacity group relative"
              >
                <div className="w-full h-full grid grid-cols-4 gap-1 rounded-lg overflow-hidden">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="aspect-square overflow-hidden">
                      <img 
                        src="/IMG_1148_1750235625689.jpeg" 
                        alt={`${song.title} Album Cover ${index + 1}`} 
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
                {/* Center Spotify logo overlay */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <SiSpotify className="text-black text-sm" />
                </div>
              </a>
            </div>
          )}
          
          {!isShort && song.artistId === 2 && (
            <div className="p-4 pt-2">
              <a 
                href="https://youtu.be/f92yNmmvgUk?si=u4SdiO7tIQj4ZA78" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full aspect-square bg-gray-600 rounded-lg overflow-hidden hover:opacity-90 transition-opacity relative group"
              >
                <img 
                  src="https://img.youtube.com/vi/f92yNmmvgUk/maxresdefault.jpg" 
                  alt={`${song.title} YouTube thumbnail`} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center">
                  <h4 className="text-white font-semibold mb-2">{song.title}</h4>
                  <span className="text-red-400 text-sm font-medium">Watch on YouTube</span>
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
              className={`p-2 rounded-full hover:scale-110 transition-all ${
                isCurrentTrack 
                  ? 'bg-amber-500 text-black' 
                  : 'bg-spotify-green text-black'
              }`}
              onClick={handlePlayToggle}
            >
              {isCurrentlyPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            {isCurrentTrack && (
              <div className="flex items-center text-xs text-amber-400">
                <Volume2 className="h-3 w-3 mr-1" />
                <span className="text-xs">Crossfade Ready</span>
              </div>
            )}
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
