import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Music2, Music } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTVChannel } from "@/context/tv-channel-context";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { triggerChannelSwitch } = useTVChannel();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path: string) => {
    triggerChannelSwitch(path);
    setIsMobileMenuOpen(false); // Close mobile menu when navigating
    setTimeout(() => {
      setLocation(path);
    }, 300); // Delay to allow channel switch animation
  };

  return (
    <nav className={`fixed top-0 w-full z-50 border-b border-dark-tertiary transition-all duration-300 ${
      isScrolled ? 'bg-dark-primary/95 backdrop-blur-sm' : 'bg-dark-primary/95'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between w-full">
          <button 
            onClick={() => handleNavigation('/')}
            className="text-2xl font-bold text-blue-200 flex items-center hover:text-spotify-green transition-colors"
          >
            <span className="mr-2 text-2xl">🌐</span>
            chnl301
          </button>
          
          <div className="hidden md:flex space-x-2 lg:space-x-8 items-center">
            <button 
              onClick={() => handleNavigation('/')}
              className={`transition-all duration-300 text-sm lg:text-lg font-semibold px-3 lg:px-6 py-2 lg:py-4 rounded-lg hover:bg-dark-tertiary nav-transition ${
                location === '/' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
              }`}
              style={{ minWidth: '60px', display: 'block' }}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigation('/artists')}
              className={`transition-all duration-300 text-sm lg:text-lg font-semibold px-3 lg:px-6 py-2 lg:py-4 rounded-lg hover:bg-dark-tertiary nav-transition ${
                location === '/artists' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
              }`}
              style={{ minWidth: '60px', display: 'block' }}
            >
              Artists
            </button>
            <button 
              onClick={() => handleNavigation('/music')}
              className={`transition-all duration-300 text-sm lg:text-lg font-semibold px-3 lg:px-6 py-2 lg:py-4 rounded-lg hover:bg-dark-tertiary nav-transition ${
                location === '/music' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
              }`}
              style={{ minWidth: '60px', display: 'block' }}
            >
              Music
            </button>
            <button 
              onClick={() => handleNavigation('/press')}
              className={`transition-all duration-300 text-sm lg:text-lg font-semibold px-3 lg:px-6 py-2 lg:py-4 rounded-lg hover:bg-dark-tertiary nav-transition ${
                location === '/press' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
              }`}
              style={{ minWidth: '60px', display: 'block' }}
            >
              Press
            </button>
            <button 
              onClick={() => handleNavigation('/about')}
              className={`transition-all duration-300 text-sm lg:text-lg font-semibold px-3 lg:px-6 py-2 lg:py-4 rounded-lg hover:bg-dark-tertiary nav-transition ${
                location === '/about' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
              }`}
              style={{ minWidth: '60px', display: 'block' }}
            >
              About
            </button>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="md:hidden text-blue-200 hover:bg-dark-tertiary hover:text-white p-2 rounded-lg transition-all duration-200 touch-manipulation"
            onClick={() => {
              console.log('Burger menu clicked, current state:', isMobileMenuOpen);
              setIsMobileMenuOpen(!isMobileMenuOpen);
            }}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark-primary/98 backdrop-blur-sm border-t border-dark-tertiary animate-in slide-in-from-top-2 duration-300">
          <div className="container mx-auto px-4 py-4">
            {/* Featured tabs - Artists and Music side by side */}
            <div className="flex justify-between mb-4 gap-2">
              <button 
                onClick={() => handleNavigation('/artists')}
                className={`flex-1 text-center transition-all duration-300 text-lg font-semibold px-4 py-3 rounded-lg hover:bg-dark-tertiary touch-manipulation ${
                  location === '/artists' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
                }`}
              >
                Meet the Artists
              </button>
              <button 
                onClick={() => handleNavigation('/music')}
                className={`flex-1 text-center transition-all duration-300 text-lg font-semibold px-4 py-3 rounded-lg hover:bg-dark-tertiary touch-manipulation ${
                  location === '/music' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
                }`}
              >
                Discover the Music
              </button>
            </div>
            
            {/* Other navigation items */}
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => handleNavigation('/')}
                className={`text-left transition-all duration-300 text-lg font-semibold px-4 py-3 rounded-lg hover:bg-dark-tertiary touch-manipulation ${
                  location === '/' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigation('/press')}
                className={`text-left transition-all duration-300 text-lg font-semibold px-4 py-3 rounded-lg hover:bg-dark-tertiary touch-manipulation ${
                  location === '/press' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
                }`}
              >
                Press
              </button>
              <button 
                onClick={() => handleNavigation('/about')}
                className={`text-left transition-all duration-300 text-lg font-semibold px-4 py-3 rounded-lg hover:bg-dark-tertiary touch-manipulation ${
                  location === '/about' ? 'text-spotify-green bg-dark-tertiary' : 'text-white hover:text-spotify-green'
                }`}
              >
                About
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
