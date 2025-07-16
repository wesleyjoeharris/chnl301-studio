import { Button } from "@/components/ui/button";
import { ChevronDown, Music } from "lucide-react";
import { Music2 } from "lucide-react";
import { useLocation } from "wouter";
import { useTVChannel } from "@/context/tv-channel-context";

export default function HeroSection() {
  const [location, setLocation] = useLocation();
  const { triggerChannelSwitch } = useTVChannel();

  const handleNavigation = (path: string) => {
    triggerChannelSwitch(path);
    setTimeout(() => {
      setLocation(path);
    }, 300); // Delay to allow channel switch animation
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
            video.playbackRate = 1.00; // Set to normal speed
          }
        }}
        onCanPlay={() => {
          console.log('Video ready to play');
          const video = document.querySelector('video');
          if (video) {
            video.playbackRate = 1.00; // Set to normal speed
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
            className="border-2 border-white bg-black/60 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-2xl backdrop-blur-md"
            onClick={() => handleNavigation('/artists')}
          >
            Meet the Artists
          </Button>
        </div>
        
        {/* Right side button - positioned to avoid video text */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 pointer-events-auto">
          <Button 
            className="border-2 border-white bg-black/60 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition-all shadow-2xl backdrop-blur-md"
            onClick={() => handleNavigation('/music')}
          >
            Discover the Music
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
