import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, Users, Trophy, Clock } from 'lucide-react';
import Layout from '@/components/Layout';
import { Helmet } from "react-helmet-async";
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

// events.ts or inside your component
const events = [
  {
    id: 1,
    title: "Offstrike 2026",
    game: "CS2",
date: new Date("2026-03-23T18:00:00"),
    location: "Karachi, Pakistan",
    prizePool: "$10,000",
    teams: 6,
    status: "upcoming",
    image: "/banner.png",
  },
];

const useCountdown = (targetDate: Date) => {
  const calculateTimeLeft = () => {
    const difference = targetDate.getTime() - new Date().getTime();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};
const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="flex gap-3 text-center">
      {[
        { value: days, label: "DAYS" },
        { value: hours, label: "HOURS" },
        { value: minutes, label: "MINUTES" },
        { value: seconds, label: "SECONDS" },
      ].map((item, i) => (
        <div
          key={i}
          className="flex flex-col items-center bg-black/40 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 min-w-[70px]"
        >
          <span className="font-orbitron text-2xl font-bold text-[#CCFF33]">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="text-xs text-gray-400 uppercase tracking-wider mt-1">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};
const Events = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo(
        '.event-card',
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
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const pastEvents = events.filter((e) => e.status === 'completed');

  return (
    <Layout>
       <Helmet>
      <title>Offstrike Events | International CS2 Esports Tournaments</title>
      <meta name="description" content="Explore Offstrike (OFS) international esports events including Counter-Strike 2 tournaments and global competitions." />
    </Helmet>
      <section className="relative min-h-screen pt-32 pb-20">

        
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

        <div className="relative z-10 container mx-auto px-4">
          {/* Header */}
          <div ref={titleRef} className="text-center mb-16">
            <span className="inline-block px-4 py-1 mb-4 text-xs font-orbitron uppercase tracking-widest text-primary border border-primary/30 rounded-full">
              Compete & Conquer
            </span>
            <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-6">
              <span className="text-foreground">TOURNAMENTS &</span>{' '}
              <span className="text-neon-magenta text-glow-magenta">EVENTS</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From local showdowns to international championships — find your next battleground.
            </p>
          </div>

          {/* Upcoming Events */}
          <div ref={cardsRef} className="mb-16">
            <h2 className="font-orbitron text-2xl font-bold mb-8 flex items-center gap-3">
              <Clock className="w-6 h-6 text-primary" />
              <span>Upcoming Events</span>
            </h2>

            <div className="space-y-6">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="event-card group relative bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Image */}
                    <div className="relative lg:w-80 h-48 lg:h-auto overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
                      <span className="absolute btn-neon-purple-text top-4 left-4 px-3 py-1 bg-primary rounded-full text-xs font-orbitron font-bold text-primary-foreground">
                        {event.game}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="font-orbitron text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {event.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {event.teams} Teams
                          </span>
                          <span className="flex items-center gap-1">
                            <Trophy className="w-4 h-4 text-primary" />
                            {event.prizePool}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <CountdownTimer targetDate={event.date} />
                        <Link to="/events/eventnews">
                        <button className="btn-neon text-xs py-2 px-6">
                        Read More
                        </button>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-neon-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              ))}
            </div>
          </div>

          {/* Past Events */}
         
        </div>
      </section>
    </Layout>
  );
};

export default Events;
