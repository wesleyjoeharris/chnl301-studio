import { useQuery } from "@tanstack/react-query";
import SongCard from "@/components/song-card";
import { Skeleton } from "@/components/ui/skeleton";
import { SiSpotify } from "react-icons/si";
import { Instagram, Youtube, Play } from "lucide-react";
import type { Artist, Song } from "@shared/schema";
import { useState } from "react";

// Heavy Handed Card Component for YouTube Short display
function HeavyHandedCard({ song }: { song: Song }) {
  const [isHovered, setIsHovered] = useState(false);
  
  function getYouTubeVideoId(url: string): string | null {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }

  const youtubeVideoId = getYouTubeVideoId(song.youtubeUrl || '');

  if (!youtubeVideoId) {
    return (
      <div className="w-full h-96 bg-dark-tertiary rounded-lg flex items-center justify-center">
        <p className="text-muted">Video not available</p>
      </div>
    );
  }

  return (
    <div className="flex gap-6 p-6">
      {/* Left side - Video (YouTube Short style) */}
      <div className="flex-1">
        <div 
          className="w-full h-96 overflow-hidden relative group rounded-lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${youtubeVideoId}?${isHovered ? 'autoplay=1&mute=0' : ''}&controls=1&modestbranding=1&rel=0&enablejsapi=1`}
            title={`${song.title} - YouTube Short`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="rounded-lg transition-all duration-300 object-cover"
            style={{ 
              aspectRatio: '9/16', // YouTube Short aspect ratio
              minHeight: '100%',
              minWidth: '100%'
            }}
          />
          {/* Hover overlay with play indicator */}
          {!isHovered && (
            <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-red-600 text-white rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                <Play className="h-8 w-8" />
              </div>
            </div>
          )}
          {/* Video status indicator */}
          <div className="absolute top-4 right-4 bg-red-600 text-white text-sm px-3 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {isHovered ? 'Playing' : 'Hover to play'}
          </div>
        </div>
      </div>

      {/* Right side - Content */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="space-y-4">
          <h4 className="text-3xl font-bold text-white">{song.title}</h4>
          <p className="text-lg text-muted">
            A powerful track that showcases Isaiah Bradshaw's lyrical prowess and musical depth. 
            Experience the raw energy and emotion in this standout performance.
          </p>
          <div className="flex items-center space-x-4 pt-4">
            <a 
              href={song.youtubeUrl || '#'} 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-red-600 text-white font-semibold py-3 px-6 rounded-full hover:bg-red-700 transition-colors"
            >
              <Youtube className="mr-2 h-5 w-5" />
              Watch Full Video
            </a>
            {song.spotifyUrl && (
              <a 
                href={song.spotifyUrl} 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-spotify-green text-black font-semibold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors"
              >
                <SiSpotify className="mr-2 h-5 w-5" />
                Listen on Spotify
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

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
      return artistSongs.filter(song => song.title !== "Coffee In The Hills");
    }
    
    return artistSongs;
  };

  if (isLoading) {
    return (
      <section id="music" className="pt-32 pb-20 bg-dark-primary">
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
    <section id="music" className="pt-32 pb-20 bg-dark-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Music</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto font-monoton">
            Collaborations along our path
          </p>
        </div>

        <div className="space-y-24">
          {/* YouTube Videos Section */}
          <div className="max-w-6xl mx-auto">
            <h3 className="text-3xl font-bold mb-12 text-center">Latest Videos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {songs?.filter(song => song.youtubeUrl).map((song) => {
                const artist = artists?.find(a => a.id === song.artistId);
                const isHeavyHanded = song.title === "Heavy Handed";
                
                return (
                  <div key={song.id} className={`group ${isHeavyHanded ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                    <div className="bg-dark-secondary rounded-xl overflow-hidden hover:bg-dark-tertiary transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                      {isHeavyHanded ? (
                        <HeavyHandedCard song={song} />
                      ) : (
                        <SongCard song={song} />
                      )}
                      {/* Artist Attribution */}
                      {artist && (
                        <div className="p-6 pt-4 border-t border-dark-tertiary">
                          <p className="text-sm text-muted">
                            by{' '}
                            <a 
                              href={artist.soundcloudUrl || '#'} 
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-spotify-green hover:underline font-medium"
                            >
                              {artist.name}
                            </a>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Spotify Playlists Section */}
          <div className="max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold mb-12 text-center">Spotify Playlists</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center">
              {/* CHNL301 N Friends Playlist */}
              <div className="bg-dark-secondary rounded-xl p-8 w-full hover:bg-dark-tertiary transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                <div className="w-full aspect-square rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/Screen Shot 2025-06-18 at 12.03.16 AM_1750230242680.png" 
                    alt="CHNL301 N Friends Playlist Cover" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-xl mb-4">CHNL301 N Friends</h4>
                <a 
                  href="https://open.spotify.com/playlist/63aYBfvsPFZ7IuubPvgY8J" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-spotify-green text-black font-semibold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors"
                >
                  <SiSpotify className="mr-2 text-lg" />
                  Listen on Spotify
                </a>
              </div>

              {/* Natty Clxssic Playlist */}
              {(() => {
                const nattyPlaylist = songs?.find(song => song.title === "Natty Clxssic Spotify Playlist");
                const nattyArtist = artists?.find(a => a.id === nattyPlaylist?.artistId);
                
                if (!nattyPlaylist || !nattyArtist) return null;
                
                return (
                  <div className="bg-dark-secondary rounded-xl p-8 w-full hover:bg-dark-tertiary transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                    <div className="w-full aspect-square rounded-lg mb-6 overflow-hidden">
                      <img 
                        src={nattyPlaylist.artworkUrl || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'} 
                        alt="Natty Clxssic Playlist Cover" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-xl mb-4">{nattyArtist.name}</h4>
                    <a 
                      href={nattyPlaylist.spotifyUrl || '#'} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full bg-spotify-green text-black font-semibold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors"
                    >
                      <SiSpotify className="mr-2 text-lg" />
                      Listen on Spotify
                    </a>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Artist Spotify Profiles */}
          <div className="max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold mb-12 text-center">Follow Our Artists</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {artists?.map((artist) => (
              <div key={artist.id} className="bg-dark-secondary rounded-xl p-6 text-center hover:bg-dark-tertiary transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                  <img 
                    src={artist.imageUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200'} 
                    alt={`${artist.name} profile`} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-lg mb-2">{artist.name}</h4>
                <p className="text-muted text-sm mb-4">{artist.role}</p>
                <div className="flex justify-center space-x-4">
                  {artist.name === "NoBryant" ? (
                    <a 
                      href="https://www.youtube.com/@ToTheThirdPlace" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      <Youtube className="text-xl" />
                    </a>
                  ) : artist.soundcloudUrl && (
                    <a 
                      href={artist.soundcloudUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-spotify-green hover:text-spotify-green transition-colors"
                    >
                      <SiSpotify className="text-xl" />
                    </a>
                  )}
                  {artist.instagramUrl && (
                    <a 
                      href={artist.instagramUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-white transition-colors"
                    >
                      <Instagram className="text-xl" />
                    </a>
                  )}
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
