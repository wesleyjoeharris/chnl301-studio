import { useQuery } from "@tanstack/react-query";
import ArtistCard from "@/components/artist-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Artist } from "@shared/schema";

export default function ArtistsSection() {
  const { data: artists, isLoading, error } = useQuery<Artist[]>({
    queryKey: ['/api/artists'],
  });

  if (error) {
    return (
      <section id="about" className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-gray-400">Artists</h2>
            <p className="text-gray-400 text-xl mb-4">The unique voices</p>
            <p className="text-red-400">Failed to load artists. Please try again later.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20 bg-dark-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 text-gray-400">Artists</h2>
          <p className="text-gray-400 text-xl mb-4">The unique voices</p>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Four unique voices, one collective vision. Discover the stories behind Chnl301.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-dark-tertiary rounded-2xl overflow-hidden">
                <Skeleton className="w-full h-64" />
                <div className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-16 w-full mb-6" />
                  <div className="flex space-x-4">
                    <Skeleton className="h-6 w-6" />
                    <Skeleton className="h-6 w-6" />
                    <Skeleton className="h-6 w-6" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            artists?.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
