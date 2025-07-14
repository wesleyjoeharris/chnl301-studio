import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ArtistsSection from "@/components/artists-section";
import MusicSection from "@/components/music-section";
import EventRecapSection from "@/components/event-recap-section";
import AboutSection from "@/components/about-section";
import AudioControls from "@/components/audio-controls";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary text-white">
      <Navigation />
      <main>
        <HeroSection />
        <ArtistsSection />
        <MusicSection />
        <EventRecapSection />
        <AboutSection />
      </main>
      <Footer />
      <AudioControls />
    </div>
  );
}
