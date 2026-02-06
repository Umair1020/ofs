import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.5,
          onComplete,
        });
      },
    });

    // Animate logo entrance
    tl.fromTo(
      logoRef.current,
      { scale: 0, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: 'back.out(1.7)' }
    );

    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    // Progress bar animation
    tl.to(progressRef.current, {
      scaleX: 1,
      duration: 2,
      ease: 'power2.inOut',
    }, '-=0.5');

    // Pulse animation on logo
    tl.to(logoRef.current, {
      scale: 1.1,
      duration: 0.3,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut',
    });

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--neon-cyan) / 0.1) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--neon-cyan) / 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-neon-cyan/20 blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-neon-magenta/20 blur-[100px] animate-pulse" />

      {/* Logo */}
      <div ref={logoRef} className="relative mb-8">
        <div className="relative">
          <h1 className="font-orbitron text-6xl md:text-8xl font-black tracking-wider">
            <span className="text-primary text-glow-cyan"> <img src="/logo.png" className="logo mx-auto" /></span>
          </h1>
          {/* Scanline effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent animate-neon-line" />
          </div>
        </div>
        <p className="text-muted-foreground text-center mt-4 font-orbitron text-sm tracking-[0.3em] uppercase">
   The Ultimate Global Clash
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 md:w-80 h-1 bg-secondary rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Loading text */}
      <p className="mt-4 text-muted-foreground font-orbitron text-xs tracking-widest">
        INITIALIZING... {Math.min(100, Math.round(progress))}%
      </p>
    </div>
  );
};

export default Preloader;
