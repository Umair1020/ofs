import { useEffect, useRef, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  showPreloader?: boolean;
}

const Layout = ({ children }: LayoutProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Scroll to top on route change - useLayoutEffect ensures this runs before paint
  useLayoutEffect(() => {
    // Immediately scroll to top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname]);

  useEffect(() => {
    // Page transition animation with GSAP
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: 'power3.out',
          clearProps: 'all'
        }
      );
    });

    return () => ctx.revert();
  }, [location.pathname]);

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      <div ref={contentRef}>
        {children}
      </div>
      
      <Footer />

      {/* Global ambient glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-neon-cyan/5 rounded-full blur-[200px] animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-neon-magenta/5 rounded-full blur-[200px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </main>
  );
};

export default Layout;
