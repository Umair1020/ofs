// pages/About.tsx (ya components/pages/About.tsx)
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Helmet } from "react-helmet-async";

import { Twitter, Twitch, Youtube, Trophy, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: 'Alex "Phantom" Chen',
    role: 'Team Captain',
    game: 'Valorant',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    social: { twitter: '#', twitch: '#', youtube: '#' },
  },
  {
    name: 'Sarah "Nova" Williams',
    role: 'Entry Fragger',
    game: 'CS2',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face',
    social: { twitter: '#', twitch: '#', youtube: '#' },
  },
  {
    name: 'Marcus "Blitz" Johnson',
    role: 'Support',
    game: 'League of Legends',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    social: { twitter: '#', twitch: '#', youtube: '#' },
  },
];

const About = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero video + text animation
      gsap.fromTo(
        heroRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: 'power2.out' }
      );

      gsap.fromTo(
        '.hero-title',
        { opacity: 0, y: 80 },
        { opacity: 1, y: 0, duration: 1.4, ease: 'power4.out', delay: 0.6 }
      );

      // Ambition banner parallax text
      gsap.fromTo(
        '.ambition-text',
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.6,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.ambition-section',
            start: 'top 70%',
          },
        }
      );

      // Rich text
      gsap.fromTo(
        '.rich-text p',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.rich-text',
            start: 'top 80%',
          },
        }
      );

      // Stats grid
      gsap.fromTo(
        '.stat-item',
        { opacity: 0, scale: 0.8, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: statsRef.current, start: 'top 75%' } }
      );

      // Team cards
      gsap.fromTo(
        '.team-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.team-grid', start: 'top 80%' },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>About Offstrike 2026 | International Esports Organization</title>
        <meta name="description" content="Learn about Offstrike (OFS), an international esports organization focused on professional CS2 tournaments, global competition, and elite gaming events." />
      </Helmet>

      {/* ====== 1. VIDEO HERO - VICTORY IS A JOURNEY ====== */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden">
        
        <video autoPlay loop  playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/aboutvideo.webm" type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative flex items-center justify-center h-full text-center px-6">
          <h1 className="hero-title font-orbitron text-5xl md:text-8xl lg:text-8xl font-black tracking-wider text-white drop-shadow-2xl">
            Meets a New Era of  {' '}
            <span className="text-primary text-glow-cyan block mt-4">Esports in Pakistan</span>
          </h1>
        </div>
      </section>

      {/* ====== 2. AMBITION BANNER ====== */}
      <section className="ambition-section relative h-screen min-h-[600px]">
        <div className="absolute inset-0 ">
          <img
            src="/aboutpic.jpg"
            alt="OFS Ambition"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative flex flex-col items-center justify-center h-full text-center px-6">
          <p className="ambition-text text-xl md:text-3xl   mb-6 opacity-90 btn-neon-red-text font-bold">
            Our Ambition
          </p>
          <h2 className="ambition-text font-orbitron text-5xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-2xl leading-tight">
            Focused on becoming
            <br />
            <span className="text-primary text-glow-cyan"> the top team</span>
            <br />
            worldwide
          </h2>
        </div>
      </section>

      {/* ====== 3. RICH TEXT - STORY ====== */}
      <section className="py-24 bg-background rich-text">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <h2 className="font-orbitron text-4xl md:text-6xl font-black mb-12 text-foreground">
            ABOUT US

            <br />
            <span className="text-primary">Where Competition Meets a New Era of Esports in Pakistan</span>
          </h2>

          <div className="space-y-8 text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            <p>
              We are building Pakistan’s next chapter in competitive gaming, an ecosystem where high-level esports, world-class production, and global participation come together. Our mission is simple:
              elevate Pakistan into a serious, internationally recognized esports destination.
              {/* 
              <strong className="text-primary"> OFS </strong> */} <br />
              With Counter-Strike rising worldwide, Pakistan stands at a turning point. The country now attracts global attention, talent, and investment—and for the first time ever, we are hosting a fully international Tier-2 Counter-Strike LAN, the biggest in Pakistan’s history. This landmark event brings rising teams from Europe, South-East Asia, and beyond to compete on Pakistani soil, setting a new benchmark for what’s possible in the region.

            </p>

            <h2 className="font-orbitron text-4xl md:text-6xl font-black mb-12 text-foreground">
              POWERED BY EXPERTS: THE JOINT VENTURE


              <br />

            </h2>
            <p>
              OFFSTRIKE is the result of a powerful joint venture
              <strong className="text-primary"> between , two industry leaders</strong>,
              combining specialized knowledge to guarantee a premium event experience.
            </p>
            <ul>
              <li>
                Spotcomm Global: Brings over six years of experience leading Pakistan's esports network infrastructure. They ensure reliable, low-latency connectivity, reinforcing our commitment to international-standard competitive play.

              </li>
              <br />
              <li>
                Vider Media: Delivers excellence in premium esports production and event management. Their focus is on creating high-quality broadcasts and large-scale events that will showcase esports talent to the world.


              </li>
            </ul>
          </div>
        </div>
      </section>


      <section className="py-24 bg-background rich-text">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <h2 className="font-orbitron text-4xl md:text-6xl font-black mb-12 text-foreground">
            WHAT WE DO

            <br />
            <span className="text-primary">Creating Competitive Experiences With Global Standards
            </span>
          </h2>

          <div className="space-y-8 text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            <p>
              We build high-impact esports experiences—shaped for players, audiences, and the future of competitive gaming in Pakistan.




            </p>
            <ul>
              <li>Our work spans: </li>
              <p>International-standard live tournaments</p>
            </ul>


            <ul>
              <li>
                Premium broadcast and storytelling experiences
                (content built for modern esports audiences)

              </li>
              <br />
              <li>
                Infrastructure, operations, and event production
                (LAN environments built to global competitive criteria)


              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* ====== 4. STATS GRID - VITALITY STYLE ====== */}
      {/* ====== STATS GRID ====== */}
      {/* <section
  ref={statsRef}
  className="py-20 bg-black/80 relative"
  
>
  <div className="relative z-10 max-w-7xl mx-auto px-5 text-center">
    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-16 text-white">
      PAST <span className="hidden md:inline">EVENT</span> PERFORMANCE
    </h2>

    <div className="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 md:gap-8">
      {[
        { value: '+10M$', label: 'Cash Prize' },
        { value: '39+', label: 'Titles' },
        { value: '16M+', label: 'Fans' },
        { value: '100+', label: 'Athletes' },
        { value: '18', label: 'Teams' },
        { value: '14', label: 'Games' },
        { value: '25+', label: 'Countries' },
      ].map((stat, i) => (
        <div
          key={i}
          className="stat-item bg-black/40 rounded-3xl py-6 md:py-10 flex flex-col items-center justify-center backdrop-blur-sm"
        >
          <div
            className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-primary text-glow-cyan"
          >
            {stat.value}
          </div>
          <p className="mt-3 text-xs sm:text-sm md:text-base text-white uppercase tracking-wider">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  </div>
</section> */}


      {/* ====== 5. TEAM ROSTER (Tera original part) ====== */}

    </Layout>
  );
};

export default About;