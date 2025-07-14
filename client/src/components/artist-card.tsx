import { Instagram } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import type { Artist } from "@shared/schema";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 mb-16 last:mb-0">
      {/* Artist Image */}
      <div className="lg:w-1/3 flex-shrink-0">
        <img 
          src={artist.imageUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'} 
          alt={`${artist.name} portrait`} 
          className="w-full aspect-square object-cover rounded-lg" 
          style={artist.name === "Isaiah Bradshaw" ? { objectPosition: "center 70%" } : {}}
        />
      </div>

      {/* Artist Info */}
      <div className="lg:w-2/3">
        <h3 className="text-3xl font-bold mb-6">
          {artist.soundcloudUrl ? (
            <a 
              href={artist.soundcloudUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-spotify-green hover:underline"
            >
              {artist.name.toUpperCase()}
            </a>
          ) : (
            <span className="text-spotify-green">{artist.name.toUpperCase()}</span>
          )}
        </h3>
        
        <div className="text-white text-base leading-relaxed mb-8 space-y-4">
          {artist.bio.split('\n\n').map((paragraph, index) => (
            <p key={index}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="flex flex-col space-y-2">
          {artist.instagramUrl && (
            <a 
              href={artist.instagramUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-spotify-green hover:underline flex items-center"
            >
              <Instagram className="mr-2 text-lg" />
              @{artist.instagramUrl.split('/').pop()?.replace(/\?.*/, '') || 'instagram'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
