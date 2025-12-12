import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sponsors = [
  { name: 'TechGiant', tier: 'platinum' },
  { name: 'GameFuel', tier: 'platinum' },
  { name: 'ProGear', tier: 'gold' },
  { name: 'StreamMax', tier: 'gold' },
  { name: 'ByteForce', tier: 'gold' },
  { name: 'PixelPro', tier: 'silver' },
  { name: 'NeonLabs', tier: 'silver' },
  { name: 'CyberTech', tier: 'silver' },
];

const SponsorsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
            toggleActions: 'play none none reverse',
          },
        }
      );

      const logos = logosRef.current?.children;
      if (logos) {
        gsap.fromTo(
          logos,
          { opacity: 0, scale: 0.8, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: logosRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum':
        return 'from-neon-cyan to-neon-cyan/50 border-neon-cyan/50 hover:border-neon-cyan';
      case 'gold':
        return 'from-amber-400 to-amber-400/50 border-amber-400/50 hover:border-amber-400';
      case 'silver':
        return 'from-slate-400 to-slate-400/50 border-slate-400/50 hover:border-slate-400';
      default:
        return 'from-primary to-primary/50 border-primary/50 hover:border-primary';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="sponsors"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-neon-cyan/5 blur-[150px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="font-orbitron text-sm uppercase tracking-[0.3em] text-primary mb-4 block">
            Our Partners
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">POWERED BY </span>
            <span className="text-neon-purple text-glow-purple">THE BEST</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We're proud to partner with industry-leading brands who share our passion for competitive gaming excellence.
          </p>
        </div>

        {/* Sponsor Logos */}
        <div
          ref={logosRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {sponsors.map((sponsor, index) => (
            <div
              key={sponsor.name}
              className={`group relative bg-card/50 backdrop-blur-sm rounded-xl p-8 border transition-all duration-500 ${getTierColor(sponsor.tier)}`}
            >
              {/* Tier badge */}
              <div className="absolute -top-2 -right-2">
                <span
                  className={`px-2 py-0.5 text-[10px] font-orbitron font-bold uppercase rounded-full bg-gradient-to-r ${getTierColor(sponsor.tier)} text-background`}
                >
                  {sponsor.tier}
                </span>
              </div>

              {/* Logo placeholder */}
              <div className="flex items-center justify-center h-16">
                <span className="font-orbitron text-xl font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                  {sponsor.name}
                </span>
              </div>

              {/* Hover glow effect */}
              <div
                className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                style={{
                  boxShadow:
                    sponsor.tier === 'platinum'
                      ? '0 0 30px hsl(var(--neon-cyan) / 0.3)'
                      : sponsor.tier === 'gold'
                      ? '0 0 30px rgb(251 191 36 / 0.3)'
                      : '0 0 30px rgb(148 163 184 / 0.3)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Become a Sponsor CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Interested in partnering with OFS ?
          </p>
          <button className="btn-neon btn-neon-magenta text-xs">
            Become a Sponsor
          </button>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;
