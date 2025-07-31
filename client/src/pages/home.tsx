import Navigation from "@/components/navigation";
import AudioControls from "@/components/audio-controls";
import Footer from "@/components/footer";

// EMERGENCY: Mobile-optimized video for home screen
function EmergencyVideoHero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Mobile-first video implementation */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 1 }}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      
      {/* Gradient fallback */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" style={{ zIndex: 0 }}></div>
      
      {/* Mobile-optimized content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-2 sm:mb-4">chnl301</h1>
        <p className="text-lg sm:text-xl lg:text-2xl opacity-90">Music Collective</p>
        
        {/* Mobile navigation buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium hover:bg-opacity-30 transition-all">
            Meet the Artists
          </button>
          <button className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium hover:bg-opacity-30 transition-all">
            Discover Music
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary text-white">
      <Navigation />
      <main>
        <EmergencyVideoHero />
      </main>
      <Footer />
      <AudioControls />
    </div>
  );
}
