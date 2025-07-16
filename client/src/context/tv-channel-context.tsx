import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface TVChannelContextType {
  currentChannel: number;
  isTransitioning: boolean;
  switchToChannel: (channel: number) => void;
  triggerChannelSwitch: (sectionId: string) => void;
}

const TVChannelContext = createContext<TVChannelContextType | undefined>(undefined);

const sectionChannels = {
  'home': 1,
  'about': 2,
  'music': 3,
  'events': 4,
  'about-us': 5
};

interface TVChannelProviderProps {
  children: ReactNode;
}

export function TVChannelProvider({ children }: TVChannelProviderProps) {
  const [currentChannel, setCurrentChannel] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const switchToChannel = useCallback((channel: number) => {
    if (isTransitioning || channel === currentChannel) return;
    
    setIsTransitioning(true);
    
    // Simulate channel switching delay
    setTimeout(() => {
      setCurrentChannel(channel);
      setIsTransitioning(false);
    }, 1200);
  }, [currentChannel, isTransitioning]);

  const triggerChannelSwitch = useCallback((sectionId: string) => {
    const channelNumber = sectionChannels[sectionId as keyof typeof sectionChannels];
    if (channelNumber) {
      switchToChannel(channelNumber);
      
      // Scroll to section after transition
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          // Calculate offset to account for navigation bar
          const navHeight = 80; // Height of navigation bar
          const elementRect = element.getBoundingClientRect();
          const absoluteElementTop = elementRect.top + window.pageYOffset;
          const targetScrollTop = absoluteElementTop - navHeight;
          
          window.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth'
          });
        } else {
          console.error(`Element with ID '${sectionId}' not found`);
        }
      }, 600);
    } else {
      console.error(`No channel mapped for section '${sectionId}'`);
    }
  }, [switchToChannel]);

  return (
    <TVChannelContext.Provider value={{
      currentChannel,
      isTransitioning,
      switchToChannel,
      triggerChannelSwitch
    }}>
      {children}
    </TVChannelContext.Provider>
  );
}

export function useTVChannel() {
  const context = useContext(TVChannelContext);
  if (!context) {
    throw new Error('useTVChannel must be used within a TVChannelProvider');
  }
  return context;
}