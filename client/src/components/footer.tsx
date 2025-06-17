import { Instagram, Twitter, Youtube, Music } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-primary py-12 border-t border-dark-tertiary">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-spotify-green mb-4">Chnl301</div>
            <p className="text-muted mb-4">
              A collective pushing the boundaries of modern music
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-muted hover:text-spotify-green transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="text-xl" />
              </a>
              <a 
                href="#" 
                className="text-muted hover:text-spotify-green transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="text-xl" />
              </a>
              <a 
                href="https://www.youtube.com/@CHNL301" 
                className="text-muted hover:text-spotify-green transition-colors"
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="text-xl" />
              </a>
              <a 
                href="#" 
                className="text-muted hover:text-spotify-green transition-colors"
                aria-label="Spotify"
              >
                <Music className="text-xl" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Music</h4>
            <ul className="space-y-2 text-muted">
              <li><a href="#" className="hover:text-blue-200 transition-colors">Latest Releases</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">All Albums</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Singles</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Collaborations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Beats</h4>
            <ul className="space-y-2 text-muted">
              <li><a href="#" className="hover:text-blue-200 transition-colors">Beat Store</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Exclusive Beats</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Custom Orders</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Licensing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted">
              <li><a href="#" className="hover:text-blue-200 transition-colors">Booking</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Collaborations</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-blue-200 transition-colors">Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-tertiary mt-8 pt-8 text-center text-muted">
          <p>&copy; 2024 Chnl301. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
