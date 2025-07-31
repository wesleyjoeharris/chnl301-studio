import Navigation from "@/components/navigation";
import AudioControls from "@/components/audio-controls";
import Footer from "@/components/footer";
import EmergencyVideo from "@/components/emergency-video";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary text-white relative">
      <EmergencyVideo />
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
