import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Music2, Music } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 border-b border-dark-tertiary transition-all duration-300 ${
      isScrolled ? 'bg-dark-primary/95 backdrop-blur-sm' : 'bg-dark-primary/95'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-spotify-green">Chnl301</div>
          
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-spotify-green transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-white hover:text-spotify-green transition-colors"
            >
              Artists
            </button>
            <button 
              onClick={() => scrollToSection('music')}
              className="text-white hover:text-spotify-green transition-colors"
            >
              Music
            </button>
            <button 
              onClick={() => scrollToSection('beats')}
              className="text-white hover:text-spotify-green transition-colors"
            >
              Beats
            </button>
            
            {/* Action buttons */}
            <div className="flex items-center space-x-3 ml-4 border-l border-gray-600 pl-4">
              <Button 
                size="sm"
                className="bg-spotify-green hover:bg-spotify-green/80 text-black font-semibold px-4 py-2 text-sm"
                onClick={() => window.open('https://open.spotify.com/artist/chnl301', '_blank')}
              >
                <Music2 className="mr-1 h-4 w-4" />
                Spotify
              </Button>
              <Button 
                size="sm"
                variant="outline" 
                className="border-spotify-green text-spotify-green hover:bg-spotify-green hover:text-black px-4 py-2 text-sm"
                onClick={() => scrollToSection('beats')}
              >
                <Music className="mr-1 h-4 w-4" />
                Beats
              </Button>
            </div>
          </div>
          
          <Button variant="ghost" size="sm" className="md:hidden text-white">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
