import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AudioProvider } from "@/context/audio-context";
import { TVChannelProvider, useTVChannel } from "@/context/tv-channel-context";
import TVTransition from "@/components/tv-transition";
import Home from "@/pages/home";
import Artists from "@/pages/artists";
import Music from "@/pages/music";
import Press from "@/pages/press";
import About from "@/pages/about";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/artists" component={Artists} />
      <Route path="/music" component={Music} />
      <Route path="/press" component={Press} />
      <Route path="/about" component={About} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { currentChannel, isTransitioning } = useTVChannel();

  return (
    <div className="min-h-screen">
      <TVTransition 
        isTransitioning={isTransitioning} 
        channelNumber={currentChannel}
      >
        <Toaster />
        <Router />
      </TVTransition>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AudioProvider>
        <TVChannelProvider>
          <TooltipProvider>
            <AppContent />
          </TooltipProvider>
        </TVChannelProvider>
      </AudioProvider>
    </QueryClientProvider>
  );
}

export default App;
