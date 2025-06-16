import { Button } from "@/components/ui/button";
import { ChevronDown, Music } from "lucide-react";
import { Music2 } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster=""
        onLoadStart={() => console.log('Video loading started')}
        onError={(e) => {
          console.error('Video failed to load:', e);
          console.error('Video error code:', e.currentTarget.error?.code);
          console.error('Video error message:', e.currentTarget.error?.message);
          const fallback = document.getElementById('fallback-bg');
          if (fallback) {
            fallback.style.display = 'block';
          }
        }}
        onLoadedData={() => console.log('Video loaded successfully')}
        onCanPlay={() => console.log('Video ready to play')}
        onPlay={() => console.log('Video playing')}
        onPause={() => console.log('Video paused')}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        <source src="/hero-video.mov" type="video/quicktime" />
        Your browser does not support the video tag.
      </video>
      
      {/* Fallback background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" 
        style={{ display: 'none' }} 
        id="fallback-bg"
      ></div>
      
      {/* Light overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-10"></div>

      {/* Action buttons positioned over video */}
      <div className="relative z-10 text-center px-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            className="bg-spotify-green hover:bg-spotify-green/80 text-black font-semibold px-8 py-4 rounded-full transition-all transform hover:scale-105"
            onClick={() => window.open('https://open.spotify.com/artist/chnl301', '_blank')}
          >
            <Music2 className="mr-2 h-5 w-5" />
            Listen on Spotify
          </Button>
          <Button 
            variant="outline" 
            className="border-2 border-white hover:bg-white hover:text-black text-white font-semibold px-8 py-4 rounded-full transition-all"
            onClick={() => scrollToSection('beats')}
          >
            <Music className="mr-2 h-5 w-5" />
            Explore Beats
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white text-2xl" />
      </div>
    </section>
  );
}
