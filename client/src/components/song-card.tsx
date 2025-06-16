import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import { ExternalLink } from "lucide-react";
import type { Song } from "@shared/schema";

interface SongCardProps {
  song: Song;
}

export default function SongCard({ song }: SongCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    // In a real app, you would integrate with an audio player here
  };

  return (
    <div className="bg-dark-secondary rounded-xl p-4 hover:bg-dark-tertiary transition-colors group">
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
          <ExternalLink className="mr-1 h-4 w-4" />
          Listen on Spotify
        </a>
      </div>
    </div>
  );
}
