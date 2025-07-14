import { Instagram } from "lucide-react";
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
        className="w-full h-64 object-cover object-center" 
        style={artist.name === "Isaiah Bradshaw" ? { objectPosition: "center 70%" } : {}}
      />
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-8">{artist.name}</h3>
        <div className="text-muted text-base leading-relaxed mb-8 min-h-[200px] flex flex-col">
          <div className="flex-1">
            {artist.bio.split('\n\n').map((paragraph, index) => (
              <p key={index} className={index > 0 ? 'mt-4' : ''}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="flex space-x-4">
          {artist.instagramUrl && (
            <a 
              href={artist.instagramUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-white transition-colors"
              aria-label={`${artist.name} Instagram`}
            >
              <Instagram className="text-xl" />
            </a>
          )}

          {artist.soundcloudUrl && (
            <a 
              href={artist.soundcloudUrl} 
              target="_blank"
              rel="noopener noreferrer"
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
