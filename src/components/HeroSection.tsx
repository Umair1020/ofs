import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Helmet } from "react-helmet-async";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const carouselData = [
  {
    titles: ["NEXT LEVEL", "INNOVATION"],
    image: "/slide (1).png"
  },
  {
    titles: ["LIVING THE", "ESPORTS DREAM"],
    image: "/slide (1).jpg"
  },
  {
    titles: ["HIGH QUALITY", "HIGH IMPACT"],
    image: "/slide (2).png"
  },
  {
    titles: ["DYNAMIC GAMING", "EXPERIENCE"],
    image: "/slide (2).jpg"
  },
  {
    titles: ["ENGAGED FANS", "EXPERIENCE"],
    image: "/slide (1).jpg"
  },
  {
    titles: ["COMMERCIAL", "SUCCESS"],
    image: "/slide (4).png"
  },
];

interface Stat {
  value: number;
  unit?: string;
  label: string;
}

const stats: Stat[] = [
  { value: 7, unit: "M", label: "Impressions" },
  { value: 700, unit: "k", label: "Video Views" },
  { value: 150, unit: "K", label: "Live Viewership (Cumulative)" },
  { value: 3, unit: "X", label: "Social Engagement Rate" },
  { value: 687, unit: "k", label: "PROFILE VIEWS" },
  { value: 682, unit: "k", label: "REACH" },
];

const partners = [
  { name: "Spotcomm", image: "/spotcomm.png", hoverColor: "#7F3E98" },
  { name: "Vider Media", image: "/vidermedia.png", hoverColor: "#F18C24" },
];
const faqs = [
  {
    question: "What is the purpose of the event?",
    answer:
      "OFFSTRIKE aims to elevate Pakistan’s esports ecosystem by delivering a world-class Counter-Strike 2 tournament that matches international production, competition, and broadcast standards."
  },
  {
    question: "What is the event about?",
    answer:
      "This is a Tier-2 CS2 LAN event featuring elite teams from Europe, Southeast Asia, and Pakistan competing in a professionally produced offline tournament."
  },
  {
    question: "What is the winning prize?",
    answer:
      "The winning team will receive a total prize pool of $10,000."
  },
  {
    question: "Where is the event venue located?",
    answer:
      "The event will be held at Dreamworld Resort, Karachi."
  },
  {
    question: "Will international teams participate?",
    answer:
      "Yes. OFFSTRIKE features teams from Europe, Southeast Asia, and Pakistan, creating never-before-seen competitive matchups."
  },
  {
    question: "What game is being played?",
    answer:
      "The main title of OFFSTRIKE is Counter-Strike 2 (CS2)."
  },
  {
    question: "Will the event be livestreamed?",
    answer:
      "Yes. The event will be broadcast live with professional casters, observers, multicam production, and live stats."
  },
  {
    question: "Is the event open to the public?",
    answer:
      "Only registered spectators will be allowed to attend the event."
  },
  {
    question: "Who is organizing OFFSTRIKE?",
    answer:
      "OFFSTRIKE is a joint venture between Spotcomm Global and Vider Media."
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(2);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [countedStats, setCountedStats] = useState(stats.map(() => 0));
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Carousel Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
  }, [currentSlide]);

  // Stats Counter on Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 2000;
    const steps = duration / 30;
    const increments = stats.map((s) => s.value / steps);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setCountedStats((prev) =>
        prev.map((val, i) => Math.min(val + increments[i], stats[i].value))
      );
      if (step >= steps) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [isVisible]);

  // GSAP ANIMATIONS ON SCROLL
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Title (Desktop)
      gsap.fromTo(
        ".hero-title-desktop",
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".hero-title-desktop",
            start: "top 80%",
          },
        }
      );

      // Offstrike Intro Section
      gsap.fromTo(
        ".offstrike-title, .offstrike-text",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".offstrike-section",
            start: "top 80%",
          },
        }
      );

      // Carousel Text & Dots
      gsap.fromTo(
        ".carousel-text, .carousel-dots",
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".carousel-section",
            start: "top 80%",
          },
        }
      );

      // Partners
      gsap.fromTo(
        ".partner-card",
        { opacity: 0, y: 80, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.3,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".partners-section",
            start: "top 80%",
          },
        }
      );

      // What We Do Cards
      gsap.fromTo(
        ".what-we-do-card",
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".what-we-do-section",
            start: "top 80%",
          },
        }
      );

      // Stats Cards
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
          },
        }
      );

      // Values Section Text
      gsap.fromTo(
        ".values-title span, .values-text p",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".values-section",
            start: "top 80%",
          },
        }
      );

      // CTA
      gsap.fromTo(
        ".cta-title, .cta-button",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".cta-section",
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, [isVisible]);

  return (
    <>
      <Helmet>
        <title>Offstrike 2026 – International Tier-2 CS2 LAN Tournament Pakistan | OFS</title>
        <meta
          name="description"
          content="Offstrike 2026 is Pakistan’s first Tier-2 international Counter-Strike 2 LAN tournament, bringing elite CS2 teams to Karachi for a world-class offline esports event."
        />
      </Helmet>

      {/* ================= HERO MOBILE ================= */}
      <div
        className="w-full bg-black relative block md:hidden h-screen overflow-hidden"
        aria-label="Offstrike CS2 International Event Hero Mobile"
      >
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/aboutvideo.webm" type="video/webm" />
          <source src="/aboutvideo.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Text Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 sm:px-10">
          <h1 className="text-4xl xs:text-5xl sm:text-6xl font-extrabold leading-tight text-white tracking-tight">
            Pakistan’s First <br /> International CS-2 EVENT
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/90 font-medium max-w-md">
            Next-level esports experiences
          </p>
        </div>
      </div>

      {/* ================= HERO DESKTOP ================= */}
      <div
        className="relative bg-black overflow-hidden hidden md:block h-screen"
        aria-label="Offstrike CS2 International Event Hero Desktop"
      >
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/aboutvideo.webm" type="video/webm" />
          <source src="/aboutvideo.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Content */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="container max-w-7xl mx-auto px-5 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight text-white">
              Pakistan’s First{" "}
              <span className="block">International CS-2 EVENT</span>
            </h1>
          </div>
        </div>
      </div>


      {/* Offstrike Intro */}
      <section className="max-w-8xl text-black mx-auto px-5 py-20 offstrike-section bg-white" >
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight offstrike-title opacity-0">
            <span className="block">OFFSTRIKE WHERE  <br />THE FUN IS IN THE</span>
            <span className="block">COMPETITION</span>
          </h2>
          <p className="text-lg md:text-xl max-w-2xl offstrike-text opacity-0">
            We team up with high-energy entertainment brands ranging from e-sports to next-gen formats to deliver unforgettable experiences, deeply engaged audiences, and strong commercial impact.
          </p>
        </div>
      </section>

      {/* Carousel */}
      <section className="relative py-20 bg-cover bg-center carousel-section" style={{ backgroundImage: "url('/back1.png')" }}>
        <div className="absolute inset-0 bg-black/50 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-5">
          <div className="flex md:flex-row flex-col gap-10 items-center">

            <div className="flex flex-col justify-center md:-translate-y-6 -translate-y-2">

              <p className="text-3xl md:text-4xl font-extrabold mb-4 text-white carousel-text opacity-0">
                WHAT WE'RE ALL ABOUT
              </p>

              <h2 className="text-5xl md:text-7xl sm:text-3xl font-extrabold text-white leading-tight carousel-text opacity-0">
                {carouselData[currentSlide].titles.map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </h2>
              <div className="flex gap-3 mt-8 carousel-dots opacity-0">
                {carouselData.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`w-4 h-4 rounded-full border-2 transition-all ${i === currentSlide ? "bg-[#CCFF33] border-[#CCFF33] shadow-[0_0_10px_#CCFF33]" : "bg-[#CCFF33]/40 border-[#CCFF33]/40 hover:scale-105"}`}
                  />
                ))}
              </div>
            </div>
            <div className="relative  aspect-square overflow-hidden flex items-center">

              <div ref={carouselRef} className="flex transition-transform duration-500 ease-in-out ">
                {carouselData.map((slide, i) => (
                  <div key={i} className="flex-shrink-0 ">
                    <img
                      src={slide.image}
                      alt={slide.titles.join(" ")}
                      className="w-full h-full object-cover object-center"
                    />

                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-black/95 partners-section" style={{ backgroundImage: "url('/partners.png')", backgroundSize: "cover" }}>
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-5xl md:text-6xl font-extrabold text-center mb-16 text-white text-glow-cyan">OUR PARTNERS</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="partner-card bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:scale-110 transition-all duration-300 shadow-2xl opacity-0 group"
                style={{
                  "--hover-color": partner.hoverColor,
                }}
              >

                <img
                  src={partner.image}
                  alt={partner.name}
                  className="h-24 md:h-32 w-auto object-contain mx-auto transition-all duration-300"
                  style={{
                    filter: "brightness(0) invert(1)",
                  }}
                />

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-[#7A2CBE] text-white py-20 what-we-do-section">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-5xl font-extrabold text-center mb-20 ">WHAT WE DO</h2>

          <div className="space-y-32">
            {/* Card 1 - Competition */}
            <div className="what-we-do-card flex flex-col md:flex-row gap-20 items-center opacity-0">
              <div className="flex-1">
                <h3 className="font-extrabold leading-tight
               text-3xl sm:text-4xl md:text-5xl">
                  <span className="block">NEXT LEVEL GLOBAL</span>
                  <span className="block btn-neon-red-text">COMPETITION</span>
                </h3>

                <p className="text-xl mt-6">
                  Offstrike is a Tier-2 international Counter-Strike event. It is positioned to host competitive rising teams from Europe and South-East Asia. The goal is to establish Pakistan as a credible, recurring Tier-2 CS2 destination.
                </p>
              </div>
              <img src="/1.png" alt="Next Level Competition" className="w-full md:w-1/2 rounded-lg" />
            </div>

            {/* Card 2 - Network & Event Execution (Reversed on Desktop) */}
            <div className="what-we-do-card flex flex-col md:flex-row-reverse gap-20 items-center opacity-0">
              <div className="flex-1">
                <h3 className="font-extrabold leading-tight
               text-3xl sm:text-4xl md:text-5xl">
                  <span className="block">NEXT LEVEL NETWORK &</span>
                  <span className="block btn-neon-red-text">EVENT EXECUTION</span>
                </h3>

                <p className="text-xl mt-6">
                  Spotcomm Global has led Pakistan's e-sports network and managed services for over six years, delivering reliable, low-latency connectivity for major events. Vider Media specializes in premium e-sports production and event management, delivering high-quality broadcasts and large-scale events.
                </p>
              </div>
              <img src="/2.png" alt="Next Level Network & Event Execution" className="w-full md:w-1/2  rounded-lg" />
            </div>

            {/* Card 3 - Creativity */}
            <div className="what-we-do-card flex flex-col md:flex-row gap-20 items-center opacity-0">
              <div className="flex-1">
                <h3 className="font-extrabold leading-tight
               text-3xl sm:text-4xl md:text-5xl">
                  <span className="block">NEXT LEVEL</span>
                  <span className="block btn-neon-red-text">CREATIVITY</span>
                </h3>

                <p className="text-xl mt-6">
                  Powered by creative innovation, we craft new experiences at the intersection of competition and entertainment.
                </p>
              </div>
              <img src="/3.png" alt="Next Level Creativity" className="w-full md:w-1/2 rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        ref={statsRef}
        className="relative text-white py-20 overflow-hidden"
        style={{ backgroundImage: "url('/back2.jpeg')" }}
      >
        {/* Optional subtle overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7A2CBE]/50 to-[#7A2CBE]/90 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 text-center">
          <h2 className="font-extrabold leading-tight
               text-3xl sm:text-4xl md:text-5xl font-extrabold mb-16 text-white drop-shadow-lg">
            PAST <span className="hidden md:inline">EVENT</span> PERFORMANCE
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-card relative bg-[#7A2CBE]/80 backdrop-blur-lg rounded-3xl py-12 flex flex-col items-center border border-white/20 shadow-2xl hover:bg-[#7A2CBE]/90 transition-all duration-500 opacity-0"
              >
                {/* Inner glow border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#CCFF33]/20 to-transparent opacity-50" />

                <div className="relative z-10">
                  <div
                    style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", color: "#CCFF33" }}
                    className="font-black leading-none drop-shadow-2xl"
                  >
                    {countedStats[i].toFixed(0)}
                    {stat.unit && (
                      <span style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }} className="ml-2">
                        {stat.unit}
                      </span>
                    )}
                  </div>
                  <p className="font-black uppercase mt-6 text-white/90 text-sm sm:text-base md:text-lg tracking-wider drop-shadow">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ SECTION */}
      <section className="bg-black text-white py-24 faq-section">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-4xl md:text-6xl font-extrabold text-center mb-16">
            FREQUENTLY ASKED <span className="btn-neon-red-text">QUESTIONS</span>
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 transition-all duration-300"
              >
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <h3 className="text-lg md:text-xl font-bold pr-4">
                    {faq.question}
                  </h3>

                  <span className="text-[#CCFF33] text-3xl font-black transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-white/80 text-base md:text-lg leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white text-black py-20 values-section">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-20">
            <div className="flex-1 values-title">
              <h2 className="text-2xl md:text-5xl font-extrabold leading-none">
                <span className="md:block inline not-first:pl-1 md:pl-0">MAKE IT BOLD.</span>
                <span className="md:block inline not-first:pl-1 md:pl-0 btn-neon-purple-text">MAKE IT TOGETHER.</span>
                <span className="md:block inline not-first:pl-1 md:pl-0 btn-neon-purple-text">MAKE IT HAPPEN.</span>
              </h2>
            </div>
            <div className="flex-1 flex flex-col gap-6 text-lg md:text-xl values-text">
              <p className="opacity-0">We believe creativity, innovation...</p>
              <p className="opacity-0">We value courage...</p>
              <p className="opacity-0">We value our entrepreneurial...</p>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="py-20 bg-black text-white cta-section">
        <div className="max-w-7xl mx-auto px-5 flex md:flex-row flex-col justify-between gap-20">
          <h2 className="text-5xl md:text-7xl sm:text-3xl font-extrabold leading-none cta-title ">
            <span className="block">GET THE COMPETITIVE EDGE.</span>
            <span className="block btn-neon-red-text">JOIN THE WINNING TEAM.</span>
          </h2>
          <div className="flex flex-col gap-8">
            <p className="text-xl max-w-2xl opacity-0">If you’re looking to elevate your property...</p>
            <a href="mailto:hassam@ofs.gg" className="btn-neon-red-background btn-neon-purple-text font-black uppercase rounded-full px-10 py-6 w-fit hover:btn-neon-red-background/80 transition cta-button opacity-0">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}