import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Twitter, Twitch, Youtube, Instagram, Trophy, Users, Target, Globe, Play, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: 'PHOENIX',
    role: 'Team Captain',
    game: 'Valorant',
    rank: 'Radiant',
    stats: { kd: '2.4', winRate: '78%', matches: '500+' },
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop',
    socials: { twitter: '#', twitch: '#', youtube: '#', instagram: '#' }
  },
  {
    name: 'SHADOW',
    role: 'Entry Fragger',
    game: 'CS2',
    rank: 'Global Elite',
    stats: { kd: '2.1', winRate: '72%', matches: '800+' },
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop',
    socials: { twitter: '#', twitch: '#', youtube: '#', instagram: '#' }
  },
  {
    name: 'BLAZE',
    role: 'Support',
    game: 'League of Legends',
    rank: 'Challenger',
    stats: { kd: '1.8', winRate: '80%', matches: '1200+' },
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=400&fit=crop',
    socials: { twitter: '#', twitch: '#', youtube: '#', instagram: '#' }
  },
  {
    name: 'VORTEX',
    role: 'AWPer',
    game: 'CS2',
    rank: 'Global Elite',
    stats: { kd: '2.6', winRate: '75%', matches: '650+' },
    image: 'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=400&h=400&fit=crop',
    socials: { twitter: '#', twitch: '#', youtube: '#', instagram: '#' }
  },
  {
    name: 'NOVA',
    role: 'IGL',
    game: 'Valorant',
    rank: 'Immortal 3',
    stats: { kd: '1.9', winRate: '82%', matches: '720+' },
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=400&fit=crop',
    socials: { twitter: '#', twitch: '#', youtube: '#', instagram: '#' }
  },
  {
    name: 'TITAN',
    role: 'Flex Player',
    game: 'Apex Legends',
    rank: 'Predator',
    stats: { kd: '3.2', winRate: '68%', matches: '450+' },
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&h=400&fit=crop',
    socials: { twitter: '#', twitch: '#', youtube: '#', instagram: '#' }
  },
];

const stats = [
  { icon: Trophy, label: 'Tournament Wins', value: 150, suffix: '+' },
  { icon: Users, label: 'Active Players', value: 50, suffix: '+' },
  { icon: Target, label: 'Win Rate', value: 78, suffix: '%' },
  { icon: Globe, label: 'Countries', value: 25, suffix: '+' },
];

const mediaScreenshots = [
  'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop',
];

const pressLogos = [
  { name: 'ESPN Esports', logo: 'ESPN' },
  { name: 'Dexerto', logo: 'DEXERTO' },
  { name: 'IGN', logo: 'IGN' },
  { name: 'PC Gamer', logo: 'PC GAMER' },
  { name: 'Kotaku', logo: 'KOTAKU' },
  { name: 'The Verge', logo: 'VERGE' },
];

const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const spotcommRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const pressRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Intro text animation
      gsap.fromTo(
        introRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats counter animation
      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, scale: 0.8, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Spotcomm section animation
      gsap.fromTo(
        spotcommRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: spotcommRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Media grid animation
      const mediaItems = mediaRef.current?.querySelectorAll('.media-item');
      if (mediaItems) {
        gsap.fromTo(
          mediaItems,
          { opacity: 0, scale: 0.9, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mediaRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Team cards animation
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 80, rotateY: -15 },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              end: 'top 30%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Press logos floating animation
      const pressItems = pressRef.current?.children;
      if (pressItems) {
        gsap.fromTo(
          pressItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pressRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-neon-purple/5 blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-neon-cyan/5 blur-[150px]" />
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-neon-magenta/5 blur-[120px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="font-orbitron text-sm uppercase tracking-[0.3em] text-primary mb-4 block">
            About OFS
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">WHO WE </span>
            <span className="text-neon-magenta text-glow-magenta">ARE</span>
          </h2>
        </div>

        {/* OFS Introduction */}
        <div ref={introRef} className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <p className="text-xl md:text-2xl text-foreground/90 font-light leading-relaxed">
            <span className="text-primary font-semibold">OFS</span> is a premier esports organization 
            dedicated to fostering elite competitive gaming talent across the globe.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our <span className="text-neon-cyan">mission</span> is to create a world-class ecosystem 
            where players can thrive, compete, and achieve greatness. We believe in the power of 
            gaming to unite communities and create legendary moments.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our <span className="text-neon-magenta">vision</span> is to become the most recognized 
            and respected esports brand globally, known for excellence, integrity, and innovation 
            in competitive gaming.
          </p>
        </div>

        {/* Stats Counters */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="relative group"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-xl p-6 text-center transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.2)]">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spotcomm Global Collaboration */}
        <div ref={spotcommRef} className="mb-24">
          <div className="bg-gradient-to-r from-card/80 via-card/50 to-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-cyan/10 rounded-full blur-[80px]" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-8 h-8 text-neon-cyan" />
                <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground">
                  Spotcomm Global Collaboration
                </h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <p className="text-lg text-foreground/90 leading-relaxed">
                    <span className="text-neon-magenta font-semibold">Spotcomm Global</span> will operate 
                    and produce selected OFS events and media. Both organizations collaborate to deliver 
                    next-generation esports tournaments, productions, and media coverage.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    This partnership brings together world-class production expertise with elite 
                    competitive gaming, creating unforgettable experiences for fans worldwide.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-4">
                    <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium">
                      Tournament Production
                    </span>
                    <span className="px-4 py-2 bg-neon-magenta/10 border border-neon-magenta/30 rounded-full text-neon-magenta text-sm font-medium">
                      Media Coverage
                    </span>
                    <span className="px-4 py-2 bg-neon-purple/10 border border-neon-purple/30 rounded-full text-neon-purple text-sm font-medium">
                      Global Broadcasting
                    </span>
                  </div>
                </div>
                
                <div className="relative aspect-video rounded-xl overflow-hidden border border-border/50 group cursor-pointer"
                  onClick={() => setActiveVideo(!activeVideo)}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&h=450&fit=crop" 
                    alt="Spotcomm Global Partnership"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center group-hover:bg-background/40 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-foreground font-semibold">OFS x Spotcomm Global</p>
                    <p className="text-muted-foreground text-sm">Partnership Announcement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Media Block */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground mb-4">
              <span className="text-primary">MEDIA</span> GALLERY
            </h3>
            <p className="text-muted-foreground">Highlights from our tournaments and events</p>
          </div>
          
          <div ref={mediaRef} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {mediaScreenshots.map((img, index) => (
              <motion.div
                key={index}
                className="media-item relative aspect-video rounded-xl overflow-hidden border border-border/50 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img 
                  src={img} 
                  alt={`OFS Event ${index + 1}`}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-xl transition-colors duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                    <ChevronRight className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Profiles Section Header */}
        <div className="text-center mb-12">
          <span className="font-orbitron text-sm uppercase tracking-[0.3em] text-primary mb-4 block">
            Our Roster
          </span>
          <h3 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">MEET THE </span>
            <span className="text-neon-magenta text-glow-magenta">LEGENDS</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Elite players who dominate across multiple titles. Each member brings unique skills and years of competitive experience.
          </p>
        </div>

        {/* Team Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              className="group relative"
              style={{ perspective: '1000px' }}
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative bg-card rounded-xl overflow-hidden border border-border/50 transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.2)]">
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Rank Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-neon-purple/20 border border-neon-purple/50 rounded-full">
                    <span className="text-xs font-orbitron text-neon-purple uppercase">{member.rank}</span>
                  </div>
                  
                  {/* Overlay stats on hover */}
                  <div className="absolute inset-0 bg-background/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-center p-4">
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-primary font-orbitron text-xl font-bold">{member.stats.kd}</p>
                          <p className="text-muted-foreground text-xs uppercase">K/D</p>
                        </div>
                        <div>
                          <p className="text-neon-magenta font-orbitron text-xl font-bold">{member.stats.winRate}</p>
                          <p className="text-muted-foreground text-xs uppercase">Win Rate</p>
                        </div>
                        <div>
                          <p className="text-neon-purple font-orbitron text-xl font-bold">{member.stats.matches}</p>
                          <p className="text-muted-foreground text-xs uppercase">Matches</p>
                        </div>
                      </div>
                      {/* Social links */}
                      <div className="flex items-center justify-center gap-3">
                        <a href={member.socials.twitter} className="w-10 h-10 rounded-full bg-card/50 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                          <Twitter size={18} />
                        </a>
                        <a href={member.socials.twitch} className="w-10 h-10 rounded-full bg-card/50 border border-border flex items-center justify-center text-muted-foreground hover:text-neon-purple hover:border-neon-purple transition-colors">
                          <Twitch size={18} />
                        </a>
                        <a href={member.socials.youtube} className="w-10 h-10 rounded-full bg-card/50 border border-border flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive transition-colors">
                          <Youtube size={18} />
                        </a>
                        <a href={member.socials.instagram} className="w-10 h-10 rounded-full bg-card/50 border border-border flex items-center justify-center text-muted-foreground hover:text-neon-magenta hover:border-neon-magenta transition-colors">
                          <Instagram size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-orbitron text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-xs font-orbitron text-neon-magenta uppercase tracking-wider">
                      {member.game}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </div>

                {/* Neon border effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 rounded-xl border-2 border-primary/50" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Press / Featured In */}
        <div className="text-center mb-12">
          <h3 className="font-orbitron text-xl md:text-2xl font-bold text-muted-foreground mb-2">
            FEATURED IN
          </h3>
        </div>
        
        <div ref={pressRef} className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {pressLogos.map((press, index) => (
            <motion.div
              key={press.name}
              className="group cursor-pointer"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              animate={{ y: [0, -5, 0] }}
              style={{ animationDuration: `${3 + index * 0.5}s` }}
            >
              <div className="px-6 py-3 bg-card/30 border border-border/30 rounded-lg transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_hsl(var(--neon-cyan)/0.3)]">
                <span className="font-orbitron text-lg md:text-xl text-muted-foreground group-hover:text-primary transition-colors">
                  {press.logo}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
