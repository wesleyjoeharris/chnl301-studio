import Navigation from "@/components/navigation";
import AudioControls from "@/components/audio-controls";
import Footer from "@/components/footer";
import EmergencyVideo from "@/components/emergency-video";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary text-white relative">
      {/* DIRECT VIDEO BACKGROUND - NO COMPONENTS */}
      <div className="fixed inset-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => console.log('Video failed to load')}
          onLoadStart={() => console.log('Video starting to load')}
          onCanPlay={() => console.log('Video can play')}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black -z-10"></div>
      </div>
      
      <Navigation />
      <main className="relative z-20">
        <section className="min-h-screen flex items-center justify-center">
          <div className="text-center text-white px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-2 sm:mb-4">chnl301</h1>
            <p className="text-lg sm:text-xl lg:text-2xl opacity-90">Music Collective</p>
          </div>
        </section>
      </main>
      <Footer />
      <AudioControls />
    </div>
  );
}
