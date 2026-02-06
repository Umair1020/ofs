import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, Users, Star, Rocket, X, CheckCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import { Helmet } from "react-helmet-async";

import { toast } from '@/hooks/use-toast';

const benefits = [
  { icon: Trophy, title: 'Compete', description: 'Access exclusive tournaments' },
  { icon: Users, title: 'Connect', description: 'Join thousands of gamers' },
  { icon: Gamepad2, title: 'Improve', description: 'Learn from pro players' },
  { icon: Star, title: 'Earn', description: 'Unlock exclusive rewards' },
];

const JoinNow = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', game: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 });
      gsap.fromTo('.benefit-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.5 });
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({ title: 'Application Submitted!', description: 'Welcome to OFS!' });
  };

  const closeModal = () => {
    setShowModal(false);
    setIsSubmitted(false);
    setFormData({ username: '', email: '', game: '' });
  };

  return (
    <Layout>
      <Helmet>
  <title>Join Offstrike (OFS) | Compete in Global CS2 Esports Tournaments</title>
  <meta name="description" content="Join Offstrike (OFS) and compete in international Counter-Strike 2 esports tournaments alongside elite teams and professional players." />
</Helmet>

      <section className="relative min-h-screen pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-neon-magenta/5 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-magenta/10 blur-[150px]" />

        <div className="relative z-10 container mx-auto px-4">
          {/* Header */}
          <div ref={titleRef} className="text-center mb-12">
            <div className="">
           
            </div>
            <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-4 text-center">JOIN THE ELITE
              {/* <span className="text-foreground text-center m-auto"> </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-magenta"></span> */}
            </h1><br/>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-3">
              Ready to dominate? Join OFS and become part of the most competitive eSports community.
            </p>
     <button
  onClick={() => setShowModal(true)}
  className="relative px-10 py-4 rounded-xl font-orbitron font-bold uppercase tracking-wider overflow-hidden
             text-[#CCFF33] border-2 border-[#CCFF33] bg-transparent
             hover:bg-[#CCFF33] hover:text-black hover:shadow-[0_0_30px_hsl(76,100%,60%)] transition-all duration-300"
>
  Apply Now
</button>


          </div>

          {/* Benefits - Compact */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="benefit-card bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50 text-center hover:border-primary/50 transition-all"
              >
                <benefit.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <h3 className="font-orbitron text-sm font-bold text-foreground">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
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
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-card border border-border/50 rounded-2xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeModal} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>

              {!isSubmitted ? (
                <>
                  <h3 className="font-orbitron text-xl font-bold text-foreground mb-4 text-center">Join OFS</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Gamertag</label>
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Main Game</label>
                      <select
                        value={formData.game}
                        onChange={(e) => setFormData({ ...formData, game: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-all"
                        required
                      >
                        <option value="">Select game</option>
                        <option value="valorant">Valorant</option>
                        <option value="cs2">CS2</option>
                        <option value="lol">League of Legends</option>
                        <option value="apex">Apex Legends</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full py-3 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-lg font-orbitron font-bold text-background text-white text-[#fff] border-2 border-[#CCFF33] bg-transparent
             hover:bg-[#CCFF33] hover:text-black hover:shadow-[0_0_30px_hsl(76,100%,60%)] transition-all duration-300">
                      Submit Application
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-orbitron text-xl font-bold text-foreground mb-2">Welcome to OFS!</h3>
                  <p className="text-muted-foreground text-sm mb-4">Check your email for next steps.</p>
                  <button onClick={closeModal} className="btn-neon">Got It</button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default JoinNow;
