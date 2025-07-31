import { Button } from "@/components/ui/button";
import { ChevronDown, Music } from "lucide-react";
import { Music2 } from "lucide-react";
import { useLocation } from "wouter";
import { useTVChannel } from "@/context/tv-channel-context";
import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const [location, setLocation] = useLocation();
  const { triggerChannelSwitch } = useTVChannel();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [leftHover, setLeftHover] = useState(false);
  const [rightHover, setRightHover] = useState(false);

  const handleNavigation = (path: string) => {
    triggerChannelSwitch(path);
    setTimeout(() => {
      setLocation(path);
    }, 300); // Delay to allow channel switch animation
  };

  // EMERGENCY FIX - ULTRA SIMPLE VIDEO
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        console.log('Autoplay failed');
      });
    }
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{ 
          zIndex: 10
        }}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Fallback background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" 
        style={{ display: 'block', zIndex: 1 }} 
        id="fallback-bg"
      ></div>
      
      {/* Light overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      
      {/* Static overlay for left side */}
      <div 
        className={`absolute left-0 top-0 w-1/2 h-full pointer-events-none transition-opacity duration-200 ${leftHover ? 'opacity-30' : 'opacity-0'}`}
        style={{
          background: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.1) 2px,
              rgba(255, 255, 255, 0.1) 4px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.05) 2px,
              rgba(255, 255, 255, 0.05) 4px
            )
          `,
          animation: leftHover ? 'tv-static 0.1s infinite' : 'none'
        }}
      ></div>
      
      {/* Static overlay for right side */}
      <div 
        className={`absolute right-0 top-0 w-1/2 h-full pointer-events-none transition-opacity duration-200 ${rightHover ? 'opacity-30' : 'opacity-0'}`}
        style={{
          background: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.1) 2px,
              rgba(255, 255, 255, 0.1) 4px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.05) 2px,
              rgba(255, 255, 255, 0.05) 4px
            )
          `,
          animation: rightHover ? 'tv-static 0.1s infinite' : 'none'
        }}
      ></div>

      {/* Action buttons positioned strategically over video without blocking content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        {/* Desktop buttons */}
        <div className="hidden md:contents">
          {/* Left side button - positioned to avoid video text */}
          <div 
            className="absolute left-8 top-1/2 transform -translate-y-1/2 pointer-events-auto"
            onMouseEnter={() => setLeftHover(true)}
            onMouseLeave={() => setLeftHover(false)}
          >
            <Button 
              className="border-2 border-white bg-black/60 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-125 hover:shadow-3xl active:scale-110 shadow-2xl backdrop-blur-md"
              onClick={() => handleNavigation('/artists')}
            >
              Meet the Artists
            </Button>
          </div>
          
          {/* Right side button - positioned to avoid video text */}
          <div 
            className="absolute right-8 top-1/2 transform -translate-y-1/2 pointer-events-auto"
            onMouseEnter={() => setRightHover(true)}
            onMouseLeave={() => setRightHover(false)}
          >
            <Button 
              className="border-2 border-white bg-black/60 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-125 hover:shadow-3xl active:scale-110 shadow-2xl backdrop-blur-md"
              onClick={() => handleNavigation('/music')}
            >
              Discover the Music
            </Button>
          </div>
        </div>
        
        {/* Mobile buttons - stacked vertically at bottom */}
        <div className="md:hidden absolute bottom-20 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <div className="flex flex-col space-y-4 items-center">
            <Button 
              className="border-2 border-white bg-black/60 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl backdrop-blur-md text-sm"
              onClick={() => handleNavigation('/artists')}
            >
              Meet the Artists
            </Button>
            <Button 
              className="border-2 border-white bg-black/60 hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl backdrop-blur-md text-sm"
              onClick={() => handleNavigation('/music')}
            >
              Discover the Music
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-blue-200 text-2xl" />
      </div>
    </section>
  );
}
