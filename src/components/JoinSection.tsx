import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Trophy, Users, Zap, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const JoinSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    gamertag: '',
    email: '',
    game: '',
    experience: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Application Submitted!',
      description: 'Welcome to OFS! We will review your application shortly.',
    });
    setShowModal(false);
    setFormData({ gamertag: '', email: '', game: '', experience: '' });
  };

  const perks = [
    { icon: Trophy, text: 'Compete in Elite Tournaments', color: 'primary' },
    { icon: Users, text: 'Join a Global Community', color: 'neon-magenta' },
    { icon: Zap, text: 'Access Exclusive Training', color: 'neon-purple' },
  ];

  return (
    <>
      <section
        ref={sectionRef}
        id="join"
        className="relative py-24 md:py-32 overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-neon-magenta/5 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-neon-magenta/10 blur-[200px]" />

        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-primary/50"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div
            ref={contentRef}
            className="relative max-w-4xl mx-auto text-center bg-card/30 backdrop-blur-xl border border-border/50 rounded-3xl p-8 md:p-16 overflow-hidden"
          >
            {/* Decorative border glow */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-purple opacity-20" style={{ mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude' }} />

            {/* Icon */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_hsl(var(--neon-cyan)/0.4)]">
              <Rocket className="w-10 h-10 text-background" />
            </div>

            {/* Title */}
            <h2 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">JOIN THE </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-purple">
                ELITE
              </span>
            </h2>

            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Ready to dominate? Join OFS and become part of the most competitive eSports community. 
              Your journey to greatness starts here.
            </p>

            {/* Perks */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
              {perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 bg-secondary/30 rounded-full border border-border/50">
                  <perk.icon className={`w-4 h-4 text-${perk.color}`} />
                  <span className="text-sm text-muted-foreground">{perk.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
<button
  onClick={() => setShowModal(true)}
  className="relative px-10 py-4 rounded-xl font-orbitron font-bold uppercase tracking-wider overflow-hidden
             text-[#CCFF33] border-2 border-[#CCFF33] bg-transparent
             hover:bg-[#CCFF33] hover:text-black hover:shadow-[0_0_30px_hsl(76,100%,60%)] transition-all duration-300"
>
  Apply Now
</button>



            {/* Stats */}
            <div className="flex items-center justify-center gap-8 mt-12 pt-8 border-t border-border/30">
              <div className="text-center">
                <p className="font-orbitron text-2xl font-bold text-primary">500+</p>
                <p className="text-xs text-muted-foreground uppercase">Active Members</p>
              </div>
              <div className="text-center">
                <p className="font-orbitron text-2xl font-bold text-neon-magenta">50+</p>
                <p className="text-xs text-muted-foreground uppercase">Countries</p>
              </div>
              <div className="text-center">
                <p className="font-orbitron text-2xl font-bold text-neon-purple">24/7</p>
                <p className="text-xs text-muted-foreground uppercase">Community</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-lg bg-card border border-border/50 rounded-2xl p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-8">
                <h3 className="font-orbitron text-2xl font-bold text-foreground mb-2">
                  Join OFS
                </h3>
                <p className="text-muted-foreground text-sm">
                  Fill out the form below to start your application
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Gamertag
                  </label>
                  <input
                    type="text"
                    value={formData.gamertag}
                    onChange={(e) => setFormData({ ...formData, gamertag: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="Your gaming name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="you@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Main Game
                  </label>
                  <select
                    value={formData.game}
                    onChange={(e) => setFormData({ ...formData, game: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  >
                    <option value="">Select your main game</option>
                    <option value="valorant">Valorant</option>
                    <option value="cs2">Counter-Strike 2</option>
                    <option value="lol">League of Legends</option>
                    <option value="apex">Apex Legends</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Experience Level
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  >
                    <option value="">Select experience level</option>
                    <option value="beginner">Beginner (0-1 years)</option>
                    <option value="intermediate">Intermediate (1-3 years)</option>
                    <option value="advanced">Advanced (3-5 years)</option>
                    <option value="pro">Professional (5+ years)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-lg font-orbitron font-bold uppercase tracking-wider text-background hover:shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)] transition-all"
                >
                  Submit Application
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default JoinSection;
