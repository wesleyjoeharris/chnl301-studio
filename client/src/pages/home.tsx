import Navigation from "@/components/navigation";
import AudioControls from "@/components/audio-controls";
import Footer from "@/components/footer";
import EmergencyVideo from "@/components/emergency-video";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary text-white relative">
      {/* DIRECT VIDEO BACKGROUND - MOBILE OPTIMIZED */}
      <div className="fixed inset-0 w-screen h-screen overflow-hidden">
        <video
          className="w-screen h-screen object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{ minWidth: '100vw', minHeight: '100vh' }}
          onError={() => console.log('Video failed to load')}
          onLoadStart={() => console.log('Video starting to load')}
          onCanPlay={() => console.log('Video can play')}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black -z-10"></div>
      </div>
      
      <Navigation />
      <main className="relative z-20 min-h-screen">
        <section className="min-h-screen flex items-center justify-center px-4 py-safe">
          <div className="text-center text-white w-full max-w-sm sm:max-w-md lg:max-w-4xl">
            <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-8xl font-light mb-1 sm:mb-2 lg:mb-4 leading-tight tracking-wide">chnl301</h1>
            <p className="text-base sm:text-lg lg:text-2xl opacity-90 mb-6 sm:mb-8">Music Collective</p>
            
            {/* Navigation buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <button 
                onClick={() => window.location.href = '/artists'}
                className="w-full sm:w-auto bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium hover:bg-opacity-30 transition-all touch-manipulation min-h-[48px]"
              >
                Meet the Artists
              </button>
              <button 
                onClick={() => window.location.href = '/music'}
                className="w-full sm:w-auto bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium hover:bg-opacity-30 transition-all touch-manipulation min-h-[48px]"
              >
                Discover Music
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AudioControls />
      
      {/* Bottom border - visible when scrolling */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white bg-opacity-20 backdrop-blur-sm z-30"></div>
    </div>
  );
}
