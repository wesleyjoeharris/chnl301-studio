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

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Set initial state
      video.style.opacity = '0';
      
      // Handle seamless looping
      const handleTimeUpdate = () => {
        if (video.duration && video.currentTime >= video.duration - 0.5) {
          video.currentTime = 0;
        }
      };

      // Timeout fallback - if video doesn't load in 10 seconds, show gradient
      const videoTimeout = setTimeout(() => {
        console.log('Video loading timeout - showing fallback');
        const fallback = document.getElementById('fallback-bg');
        if (fallback) {
          fallback.style.display = 'block';
        }
        if (video) {
          video.style.display = 'none';
        }
      }, 10000);

      const handleLoadedData = () => {
        console.log('Video loaded successfully');
        clearTimeout(videoTimeout);
        
        // Hide fallback when video loads
        const fallback = document.getElementById('fallback-bg');
        if (fallback) {
          fallback.style.display = 'none';
        }
        
        video.style.opacity = '1';
        video.style.display = 'block';
        
        // Try to play
        video.play().catch(e => {
          console.log('Autoplay blocked:', e);
          video.controls = true;
        });
      };

      // Handle video ending for seamless loop
      const handleEnded = (e: Event) => {
        e.preventDefault();
        const target = e.target as HTMLVideoElement;
        target.currentTime = 0;
        target.play();
      };

      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('ended', handleEnded);

      // Load the video
      video.load();

      return () => {
        clearTimeout(videoTimeout);
        video.removeEventListener('timeupdate', handleTimeUpdate);
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('ended', handleEnded);
      };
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
        preload="none"
        style={{ 
          animationPlayState: 'running',
          transform: 'translateZ(0)', // Hardware acceleration
          willChange: 'transform',
          opacity: 0, // Start hidden until loaded
          transition: 'opacity 0.5s ease-in-out',
          zIndex: 2 // Above fallback background
        }}
        onLoadStart={() => {
          console.log('Video loading started');
          // Show fallback while loading
          const fallback = document.getElementById('fallback-bg');
          if (fallback) {
            fallback.style.display = 'block';
          }
        }}
        onCanPlay={() => {
          console.log('Video can play');
          if (videoRef.current) {
            videoRef.current.style.opacity = '1';
            videoRef.current.style.display = 'block';
            // Try to play after it can play
            videoRef.current.play().catch(e => {
              console.log('Autoplay blocked, showing controls');
              if (videoRef.current) {
                videoRef.current.controls = true;
              }
            });
          }
          // Hide fallback when video is ready
          const fallback = document.getElementById('fallback-bg');
          if (fallback) {
            fallback.style.display = 'none';
          }
        }}
        onLoadedData={() => {
          console.log('Video data loaded');
          if (videoRef.current) {
            videoRef.current.style.opacity = '1';
          }
        }}
        onError={(e) => {
          console.error('Video failed to load:', e);
          console.error('Video error code:', e.currentTarget.error?.code);
          console.error('Video error message:', e.currentTarget.error?.message);
          console.log('Falling back to gradient background');
          
          // Show fallback immediately if video fails
          const fallback = document.getElementById('fallback-bg');
          if (fallback) {
            fallback.style.display = 'block';
          }
          // Hide the video element if it fails
          if (videoRef.current) {
            videoRef.current.style.display = 'none';
            videoRef.current.style.opacity = '0';
          }
        }}
        onPlay={() => {
          console.log('Video playing');
          const fallback = document.getElementById('fallback-bg');
          if (fallback) {
            fallback.style.display = 'none';
          }
        }}
        onPause={() => console.log('Video paused')}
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
