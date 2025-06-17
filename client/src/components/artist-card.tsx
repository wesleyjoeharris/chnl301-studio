import { Instagram, Twitter } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import type { Artist } from "@shared/schema";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <div className="bg-dark-tertiary rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
      <img 
        src={artist.imageUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'} 
        alt={`${artist.name} portrait`} 
        className="w-full h-64 object-cover" 
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{artist.name}</h3>
        <p className="text-accent-orange text-sm font-medium mb-4">{artist.role}</p>
        <p className="text-muted mb-6">
          {artist.bio}
        </p>
        <div className="flex space-x-4">
          {artist.instagramUrl && (
            <a 
              href={artist.instagramUrl} 
              className="text-muted hover:text-spotify-green transition-colors"
              aria-label={`${artist.name} Instagram`}
            >
              <Instagram className="text-xl" />
            </a>
          )}
          {artist.twitterUrl && (
            <a 
              href={artist.twitterUrl} 
              className="text-muted hover:text-spotify-green transition-colors"
              aria-label={`${artist.name} Twitter`}
            >
              <Twitter className="text-xl" />
            </a>
          )}
          {artist.soundcloudUrl && (
            <a 
              href={artist.soundcloudUrl} 
              className="text-muted hover:text-spotify-green transition-colors"
              aria-label={`${artist.name} Spotify`}
            >
              <SiSpotify className="text-xl" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
