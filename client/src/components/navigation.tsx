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
          <div className="text-2xl font-bold text-blue-200 flex items-center">
            <span className="mr-2 text-2xl">🌐</span>
            chnl301
          </div>
          
          <div className="hidden md:flex space-x-10">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-blue-200 hover:text-spotify-green transition-colors text-lg font-medium px-4 py-2 rounded-lg hover:bg-dark-tertiary"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-blue-200 hover:text-spotify-green transition-colors text-lg font-medium px-4 py-2 rounded-lg hover:bg-dark-tertiary"
            >
              Artists
            </button>
            <button 
              onClick={() => scrollToSection('music')}
              className="text-blue-200 hover:text-spotify-green transition-colors text-lg font-medium px-4 py-2 rounded-lg hover:bg-dark-tertiary"
            >
              Music
            </button>
            <button 
              onClick={() => scrollToSection('events')}
              className="text-blue-200 hover:text-spotify-green transition-colors text-lg font-medium px-4 py-2 rounded-lg hover:bg-dark-tertiary"
            >
              Events
            </button>
            <button 
              onClick={() => scrollToSection('about-us')}
              className="text-blue-200 hover:text-spotify-green transition-colors text-lg font-medium px-4 py-2 rounded-lg hover:bg-dark-tertiary"
            >
              About
            </button>
          </div>
          
          <Button variant="ghost" size="sm" className="md:hidden text-blue-200">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
