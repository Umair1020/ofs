import { useState, useEffect } from 'react';
import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import EventsSection from '@/components/EventsSection';
import NewsSection from '@/components/NewsSection';
import SponsorsSection from '@/components/SponsorsSection';
import ContactSection from '@/components/ContactSection';
import JoinSection from '@/components/JoinSection';
import Footer from '@/components/Footer';
import AudioPlayer from '@/components/AudioPlayer';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLoading]);

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Preloader */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* Main Content - Full Long-Scroll Landing */}
      <div className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}>
        <Navbar />
        
        {/* Audio Player (Background Music) */}
        {/* <AudioPlayer /> */}

        {/* Hero Section */}
        <HeroSection />

       

        <Footer />
      </div>

      {/* Global ambient glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-neon-cyan/5 rounded-full blur-[200px] animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-neon-magenta/5 rounded-full blur-[200px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </main>
  );
};

export default Index;
