import Navigation from "@/components/navigation";
import AudioControls from "@/components/audio-controls";
import Footer from "@/components/footer";

// EMERGENCY: Direct video for home screen
function EmergencyVideoHero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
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
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" style={{ zIndex: 0 }}></div>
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
