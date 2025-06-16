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
        style={{ animationPlayState: 'running' }}
        onLoadStart={() => console.log('Video loading started')}
        onLoadedData={() => {
          console.log('Video loaded successfully');
          const video = document.querySelector('video');
          if (video) {
            video.playbackRate = 0.66; // Set to 2/3 speed (double from 1/3)
          }
        }}
        onCanPlay={() => {
          console.log('Video ready to play');
          const video = document.querySelector('video');
          if (video) {
            video.playbackRate = 0.66; // Set to 2/3 speed (double from 1/3)
          }
        }}
        onError={(e) => {
          console.error('Video failed to load:', e);
          console.error('Video error code:', e.currentTarget.error?.code);
          console.error('Video error message:', e.currentTarget.error?.message);
          const fallback = document.getElementById('fallback-bg');
          if (fallback) {
            fallback.style.display = 'block';
          }
        }}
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

      {/* Action buttons positioned strategically over video without blocking content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        {/* Left side button - positioned to avoid video text */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 pointer-events-auto">
          <Button 
            className="border-2 border-blue-200 bg-transparent hover:bg-blue-200 hover:text-black text-blue-200 font-semibold px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg backdrop-blur-sm"
            onClick={() => scrollToSection('about')}
          >
            <span className="mr-2 text-lg">🤘</span>
            Meet the Artists
          </Button>
        </div>
        
        {/* Right side button - positioned to avoid video text */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 pointer-events-auto">
          <Button 
            className="border-2 border-blue-200 bg-transparent hover:bg-blue-200 hover:text-black text-blue-200 font-semibold px-6 py-3 rounded-full transition-all shadow-lg backdrop-blur-sm"
            onClick={() => scrollToSection('beats')}
          >
            <span className="mr-2 text-lg">🤘</span>
            Explore Beats
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-blue-200 text-2xl" />
      </div>
    </section>
  );
}
