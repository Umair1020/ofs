import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, MapPin, MessageSquare, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');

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

      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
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
    if (!email) return;

    setIsSubmitted(true);
    toast({
      title: 'Successfully subscribed!',
      description: 'Welcome to the OFS.gg community.',
    });

    // Reset after animation
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-neon-magenta/10 blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-neon-cyan/10 blur-[150px]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--neon-cyan)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--neon-cyan)) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="font-orbitron text-sm uppercase tracking-[0.3em] text-neon-cyan mb-4 block">
            Join the Movement
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">GET IN </span>
            <span className="text-primary text-glow-cyan">TOUCH</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Subscribe to our newsletter for exclusive updates, tournament announcements, and behind-the-scenes content.
          </p>
        </div>

        {/* Contact Info + Form */}
        <div className="max-w-4xl mx-auto">
          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="glass-card p-6 text-center group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Mail className="text-primary" size={24} />
              </div>
              <h3 className="font-orbitron text-sm font-bold text-foreground mb-2">Email Us</h3>
              <p className="text-muted-foreground text-sm">contact@ofs.gg</p>
            </div>
            <div className="glass-card p-6 text-center group">
              <div className="w-12 h-12 rounded-full bg-neon-magenta/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-neon-magenta/20 transition-colors">
                <MapPin className="text-neon-magenta" size={24} />
              </div>
              <h3 className="font-orbitron text-sm font-bold text-foreground mb-2">HQ Location</h3>
              <p className="text-muted-foreground text-sm">Karachi, SH</p>
            </div>
            <div className="glass-card p-6 text-center group">
              <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-neon-purple/20 transition-colors">
                <MessageSquare className="text-neon-purple" size={24} />
              </div>
              <h3 className="font-orbitron text-sm font-bold text-foreground mb-2">Discord</h3>
              <p className="text-muted-foreground text-sm">discord.gg/ofsgg</p>
            </div>
          </div>

          {/* Newsletter Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="relative bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-8 md:p-12"
          >
            {isSubmitted ? (
              <div className="text-center py-8 animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-primary w-10 h-10" />
                </div>
                <h3 className="font-orbitron text-2xl font-bold text-foreground mb-2">
                  You're In!
                </h3>
                <p className="text-muted-foreground">
                  Welcome to the OFS.gg elite. Check your inbox for a confirmation.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h3 className="font-orbitron text-xl md:text-2xl font-bold text-foreground mb-2">
                    Subscribe to Our Newsletter
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Be the first to know about tournaments, roster updates, and exclusive content.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-6 py-4 bg-secondary/50 border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                      required
                    />
                    <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity pointer-events-none border border-primary/30" />
                  </div>
                  <button
                    type="submit"
                    className="btn-neon flex items-center justify-center gap-2 sm:w-auto"
                  >
                    <Send size={18} />
                    <span>Subscribe</span>
                  </button>
                </div>

                <p className="text-muted-foreground text-xs text-center mt-6">
                  By subscribing, you agree to receive emails from OFS.gg. No spam, ever.
                </p>
              </>
            )}

            {/* Decorative elements */}
            <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <div className="absolute -bottom-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-neon-magenta to-transparent" />
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
