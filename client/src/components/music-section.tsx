import { useQuery } from "@tanstack/react-query";
import SongCard from "@/components/song-card";
import { Skeleton } from "@/components/ui/skeleton";
import { SiSpotify } from "react-icons/si";
import type { Artist, Song } from "@shared/schema";

export default function MusicSection() {
  const { data: artists, isLoading: artistsLoading } = useQuery<Artist[]>({
    queryKey: ['/api/artists'],
  });

  const { data: songs, isLoading: songsLoading } = useQuery<Song[]>({
    queryKey: ['/api/songs'],
  });

  const isLoading = artistsLoading || songsLoading;

  const getSongsByArtist = (artistId: number) => {
    const artistSongs = songs?.filter(song => song.artistId === artistId) || [];
    
    // For Isaiah Bradshaw (artistId: 2), exclude "Coffee In The Hills"
    if (artistId === 2) {
      console.log("Isaiah Bradshaw - Before filter:", artistSongs.map(s => s.title));
      const filtered = artistSongs.filter(song => song.title !== "Coffee In The Hills");
      console.log("Isaiah Bradshaw - After filter:", filtered.map(s => s.title));
      return filtered;
    }
    
    return artistSongs;
  };

  if (isLoading) {
    return (
      <section id="music" className="py-20 bg-dark-primary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Skeleton className="h-12 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="space-y-16">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-6">
                <Skeleton className="h-8 w-48" />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 2 }).map((_, j) => (
                    <div key={j} className="bg-dark-secondary rounded-xl p-4">
                      <Skeleton className="w-full aspect-square rounded-lg mb-4" />
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2 mb-4" />
                      <div className="flex items-center space-x-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="music" className="py-20 bg-dark-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Music</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto font-monoton">
            Collaborations along our path
          </p>
        </div>

        <div className="space-y-16">
          {/* Spotify Playlist Section */}
          <div className="text-center">
            <div className="bg-dark-secondary rounded-xl p-8 max-w-4xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="w-64 h-64 flex-shrink-0">
                  <div className="w-full h-full grid grid-cols-4 gap-1 rounded-lg overflow-hidden">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div key={index} className="aspect-square overflow-hidden">
                        <img 
                          src="/Screen Shot 2025-06-18 at 12.03.16 AM_1750230242680.png" 
                          alt={`CHNL301 N Friends Playlist Cover ${index + 1}`} 
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <h4 className="font-bold text-3xl mb-6">CHNL301 N Friends</h4>
                  <p className="text-muted text-lg mb-8">Our curated playlist featuring the collective's favorite tracks and collaborations</p>
                  <a 
                    href="https://open.spotify.com/playlist/63aYBfvsPFZ7IuubPvgY8J" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-spotify-green text-black font-semibold py-4 px-8 rounded-full hover:bg-green-400 transition-colors text-lg"
                  >
                    <SiSpotify className="mr-3 text-xl" />
                    Listen on Spotify
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Artist Releases */}
          {artists?.map((artist) => {
            const artistSongs = getSongsByArtist(artist.id);
            
            if (artistSongs.length === 0) return null;



            return (
              <div key={artist.id} className="space-y-6">
                <h3 className="text-2xl font-bold text-spotify-green">
                  {artist.name} - Releases
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artistSongs.map((song) => (
                    <div key={song.id} className={`${song.youtubeUrl?.includes('/shorts/') ? 'aspect-[9/16] min-h-[500px]' : ''}`}>
                      <SongCard song={song} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
