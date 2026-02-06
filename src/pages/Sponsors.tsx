import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Zap, Award } from 'lucide-react';
import Layout from '@/components/Layout';
import { Helmet } from "react-helmet-async";


gsap.registerPlugin(ScrollTrigger);

const sponsors = {
  platinum: [
    { name: 'TBD', logo: 'https://via.placeholder.com/200x80?text=TechCore' },
    { name: 'TBD', logo: 'https://via.placeholder.com/200x80?text=HyperX' },
  ],
  gold: [
    { name: 'TBD', logo: 'https://via.placeholder.com/180x70?text=Razer' },
    { name: 'TBD', logo: 'https://via.placeholder.com/180x70?text=RedBull' },
    { name: 'TBD', logo: 'https://via.placeholder.com/180x70?text=NVIDIA' },
  ],
  silver: [
    { name: 'TBD', logo: 'https://via.placeholder.com/150x60?text=Corsair' },
    { name: 'TBD', logo: 'https://via.placeholder.com/150x60?text=SteelSeries' },
    { name: 'TBD', logo: 'https://via.placeholder.com/150x60?text=Monster' },
    { name: 'TBD', logo: 'https://via.placeholder.com/150x60?text=Intel' },
  ],
  partners: [
    { name: 'TBD', logo: 'https://via.placeholder.com/120x50?text=Twitch' },
    { name: 'TBD', logo: 'https://via.placeholder.com/120x50?text=Discord' },
    { name: 'TBD', logo: 'https://via.placeholder.com/120x50?text=Steam' },
    { name: 'TBD', logo: 'https://via.placeholder.com/120x50?text=YouTube' },
    { name: 'TBD', logo: 'https://via.placeholder.com/120x50?text=Riot' },
    { name: 'TBD', logo: 'https://via.placeholder.com/120x50?text=Valve' },
  ],
};

const tierConfig = {
  platinum: { icon: Award, color: 'primary', label: 'Platinum Partners', gradient: 'from-primary/20 to-neon-cyan/20' },
  gold: { icon: Star, color: 'yellow-500', label: 'Gold Sponsors', gradient: 'from-yellow-500/20 to-orange-500/20' },
  silver: { icon: Zap, color: 'slate-400', label: 'Silver Sponsors', gradient: 'from-slate-400/20 to-slate-500/20' },
  partners: { icon: Star, color: 'neon-purple', label: 'Official Partners', gradient: 'from-neon-purple/20 to-neon-magenta/20' },
};

const Sponsors = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const tiersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo(
        '.sponsor-tier',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: tiersRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.sponsor-logo',
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: tiersRef.current,
            start: 'top 70%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <Layout>
      <Helmet>
  <title>Offstrike Sponsors & Partners | Esports Collaborations</title>
  <meta name="description" content="Meet Offstrike (OFS) sponsors and partners supporting international esports tournaments, CS2 events, and competitive gaming initiatives." />
</Helmet>

      <section className="relative min-h-screen pt-32 pb-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

        <div className="relative z-10 container mx-auto px-4">
          {/* Header */}
          <div ref={titleRef} className="text-center mb-16">
            <span className="inline-block px-4 py-1 mb-4 text-xs font-orbitron uppercase tracking-widest text-primary border border-primary/30 rounded-full">
              Our Supporters
            </span>
            <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-6">
              <span className="text-foreground">SPONSORS &</span>{' '}
              <span className="text-neon-magenta text-glow-magenta">PARTNERS</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Powered by industry leaders who believe in excellence and share our passion for competitive gaming.
            </p>
          </div>

          {/* Sponsor Tiers */}
          <div ref={tiersRef} className="space-y-16">
            {(Object.keys(sponsors) as Array<keyof typeof sponsors>).map((tier) => {
              const config = tierConfig[tier];
              const Icon = config.icon;

              return (
                <div key={tier} className="sponsor-tier">
                  {/* Tier Header */}
                  <div className="flex items-center justify-center gap-3 mb-8">
                    <div className={`w-12 h-px bg-gradient-to-r ${config.gradient}`} />
                    <Icon className={`w-6 h-6 text-${config.color}`} />
                    <h2 className="font-orbitron text-xl font-bold uppercase tracking-wider">
                      {config.label}
                    </h2>
                    <Icon className={`w-6 h-6 text-${config.color}`} />
                    <div className={`w-12 h-px bg-gradient-to-l ${config.gradient}`} />
                  </div>

                  {/* Sponsor Grid */}
                  <div className={`flex flex-wrap items-center justify-center gap-6 ${tier === 'platinum' ? 'gap-8' : ''}`}>
                    {sponsors[tier].map((sponsor) => (
                      <div
                        key={sponsor.name}
                        className={`sponsor-logo group relative bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden ${tier === 'platinum' ? 'p-8' : tier === 'gold' ? 'p-6' : 'p-4'
                          }`}
                      >
                        {/* Glow effect */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                        {/* Logo */}
                        {/* <img
                          src={sponsor.logo}
                          alt={sponsor.name}
                          className="relative grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100"
                        /> */}
                        <h1>{sponsor.name}</h1>
                        {/* Corner accents */}
                        <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-primary/0 group-hover:border-primary/50 transition-colors duration-300" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-primary/0 group-hover:border-primary/50 transition-colors duration-300" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-primary/0 group-hover:border-primary/50 transition-colors duration-300" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-primary/0 group-hover:border-primary/50 transition-colors duration-300" />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="inline-block p-8 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
              <h3 className="font-orbitron text-2xl font-bold mb-4">
                Become a <span className="text-primary">Partner</span>
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Join our growing family of partners and reach millions of passionate gamers worldwide.
              </p>
              <button className="btn-neon">
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Sponsors;
