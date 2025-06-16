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
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onError={(e) => {
          console.error('Video error:', e);
          console.error('Video error details:', e.currentTarget.error);
        }}
        onLoadStart={() => console.log('Video loading started')}
        onLoadedData={() => console.log('Video loaded successfully')}
        onCanPlay={() => console.log('Video can play')}
        onPlay={() => console.log('Video started playing')}
      >
        <source src="/hero-video.mov" type="video/quicktime" />
        <source src="/hero-video.mov" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Fallback gradient background in case video doesn't load */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black z-0" 
           style={{ display: 'none' }} 
           id="fallback-bg"></div>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <div className="relative z-10 text-center px-6">
        <h1 className="text-6xl md:text-8xl font-black mb-6 gradient-text">
          Chnl301
        </h1>
        <p className="text-xl md:text-2xl text-muted mb-8 max-w-2xl mx-auto">
          A collective of artists pushing the boundaries of modern music
        </p>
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
