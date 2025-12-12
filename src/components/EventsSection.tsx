import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, Trophy, Users, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/hooks/use-toast'; // Assuming you have this hook
gsap.registerPlugin(ScrollTrigger);



const events = [
  {
    id: 1,
    title: 'OFS Championship 2025',
    game: 'Valorant',
    date: '2025-01-15',
     location: "Karachi, Sindh",
    prizePool: "$500,000",
    teams: 26,
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
  },
 
];
const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const target = new Date(targetDate).getTime();
      const now = Date.now();
      const diff = target - now;

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex gap-2">
      {[
        { value: timeLeft.days, label: "D" },
        { value: timeLeft.hours, label: "H" },
        { value: timeLeft.minutes, label: "M" },
        { value: timeLeft.seconds, label: "S" }
      ].map((t, i) => (
        <div key={i} className="bg-secondary/50 px-2 py-1 rounded">
          <span className="font-orbitron text-primary font-bold text-sm">
            {String(t.value).padStart(2, "0")}
          </span>
          <span className="text-muted-foreground text-xs ml-1">{t.label}</span>
        </div>
      ))}
    </div>
  );
};




const EventsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [teamFormData, setTeamFormData] = useState({
    teamName: '',
    captainEmail: '',
    members: '',
    game: '',
    eventId: '',
  });
  const [guestFormData, setGuestFormData] = useState({
    name: '',
    email: '',
    eventId: '',
  });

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
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleTeamSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/register_team.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teamFormData),
      });
      if (response.ok) {
        toast({ title: 'Team Registered!', description: 'Check your email for confirmation.' });
        setShowTeamModal(false);
        setTeamFormData({ teamName: '', captainEmail: '', members: '', game: '', eventId: '' });
      } else {
        toast({ title: 'Error', description: 'Failed to register team.' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Network error.' });
    }
  };

  const handleGuestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/register_guest.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guestFormData),
      });
      if (response.ok) {
        toast({ title: 'Guest Registered!', description: 'Check your email for your pass.' });
        setShowGuestModal(false);
        setGuestFormData({ name: '', email: '', eventId: '' });
      } else {
        toast({ title: 'Error', description: 'Failed to register guest.' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Network error.' });
    }
  };

  const openTeamModal = (event) => {
    setSelectedEvent(event);
    setTeamFormData({ ...teamFormData, eventId: event.id, game: event.game });
    setShowTeamModal(true);
  };

  const openGuestModal = (event) => {
    setSelectedEvent(event);
    setGuestFormData({ ...guestFormData, eventId: event.id });
    setShowGuestModal(true);
  };
  return (
    <section
      ref={sectionRef}
      id="events"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-neon-magenta/5 blur-[150px]" />
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-neon-cyan/5 blur-[150px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="font-orbitron text-sm uppercase tracking-[0.3em] text-neon-magenta mb-4 block">
            Compete & Win
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">UPCOMING </span>
            <span className="text-primary text-glow-cyan">EVENTS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Join our world-class tournaments and compete against the best players globally.
            Massive prize pools await the champions.
          </p>
        </div>

        {/* Events Grid */}
        <div ref={cardsRef} className="space-y-6">
          {events.map((event) => (
            <div key={event.id} className="group relative bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500">
              <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="relative lg:w-1/3 h-48 lg:h-auto overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card lg:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent lg:hidden" />

                  {/* Game badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-primary/90 rounded-full">
                    <span className="font-orbitron text-xs font-bold text-primary-foreground uppercase">
                      {event.game}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 lg:p-8">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-orbitron text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                            {event.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} className="text-primary" />
                              {new Date(event.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={14} className="text-neon-magenta" />
                              {event.location}
                            </span>
                          </div>
                        </div>

                        {/* Status badge */}
                       
                      </div>

                    </div>

                    {/* CTA */}
                   
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 via-transparent to-neon-magenta/5" />
              </div>
            </div>
          ))}
        </div>
        <AnimatePresence>
          {showTeamModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={() => setShowTeamModal(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ type: 'spring', duration: 0.5 }} className="relative w-full max-w-lg bg-card border border-border/50 rounded-2xl p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setShowTeamModal(false)} className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                <div className="text-center mb-8">
                  <h3 className="font-orbitron text-2xl font-bold text-foreground mb-2">Register Team for {selectedEvent.title}</h3>
                  <p className="text-muted-foreground text-sm">Fill out the form to register your team.</p>
                </div>
                <form onSubmit={handleTeamSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Team Name</label>
                    <input type="text" value={teamFormData.teamName} onChange={(e) => setTeamFormData({ ...teamFormData, teamName: e.target.value })} className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Team name" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Captain Email</label>
                    <input type="email" value={teamFormData.captainEmail} onChange={(e) => setTeamFormData({ ...teamFormData, captainEmail: e.target.value })} className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="captain@email.com" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Team Members (comma-separated emails)</label>
                    <input type="text" value={teamFormData.members} onChange={(e) => setTeamFormData({ ...teamFormData, members: e.target.value })} className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="member1@email.com, member2@email.com" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Game</label>
                    <input type="text" value={teamFormData.game} disabled className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground" />
                  </div>
                  <button type="submit" className="w-full py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-lg font-orbitron font-bold uppercase tracking-wider text-background hover:shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)] transition-all">Submit Team Registration</button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Guest Modal */}
        <AnimatePresence>
          {showGuestModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={() => setShowGuestModal(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ type: 'spring', duration: 0.5 }} className="relative w-full max-w-lg bg-card border border-border/50 rounded-2xl p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setShowGuestModal(false)} className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                <div className="text-center mb-8">
                  <h3 className="font-orbitron text-2xl font-bold text-foreground mb-2">Register as Guest for {selectedEvent.title}</h3>
                  <p className="text-muted-foreground text-sm">Fill out the form to get your guest pass.</p>
                </div>
                <form onSubmit={handleGuestSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Name</label>
                    <input type="text" value={guestFormData.name} onChange={(e) => setGuestFormData({ ...guestFormData, name: e.target.value })} className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Your name" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                    <input type="email" value={guestFormData.email} onChange={(e) => setGuestFormData({ ...guestFormData, email: e.target.value })} className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="you@email.com" required />
                  </div>
                  <button type="submit" className="w-full py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-lg font-orbitron font-bold uppercase tracking-wider text-background hover:shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)] transition-all">Submit Guest Registration</button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-neon btn-neon-magenta text-xs">
            View All Events
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
