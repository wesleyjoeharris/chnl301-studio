import { useQuery } from "@tanstack/react-query";
import SongCard from "@/components/song-card";
import { Skeleton } from "@/components/ui/skeleton";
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
    return songs?.filter(song => song.artistId === artistId) || [];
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
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Explore our catalog of released tracks across all streaming platforms
          </p>
        </div>

        <div className="space-y-16">
          {/* Spotify Playlist Section */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-spotify-green mb-8">
              Official Playlist
            </h3>
            <div className="flex justify-center">
              <div className="bg-dark-secondary rounded-xl p-6 max-w-md w-full">
                <div className="w-full aspect-square bg-gradient-to-br from-spotify-green to-green-400 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🎵</div>
                    <div className="text-white font-bold text-lg">CHNL301</div>
                    <div className="text-white/80 text-sm">Official Playlist</div>
                  </div>
                </div>
                <h4 className="font-bold text-xl mb-2">CHNL301 Collective</h4>
                <p className="text-muted text-sm mb-4">Our curated selection of tracks and collaborations</p>
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center w-full bg-spotify-green text-black font-semibold py-3 px-6 rounded-full hover:bg-green-400 transition-colors"
                >
                  <span className="mr-2">▶</span>
                  Listen on Spotify
                </a>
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
                    <SongCard key={song.id} song={song} />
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
