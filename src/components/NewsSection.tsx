import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const newsArticles = [
  {
    id: 1,
    title: 'OFS Secures Historic Victory at World Championship',
    excerpt: 'In a stunning display of skill and teamwork, OFS.gg clinched the world title in a nail-biting grand final.',
    category: 'Tournament',
    author: 'Sarah Chen',
    date: '2024-12-28',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
    featured: true,
  },
  {
    id: 2,
    title: 'New Roster Announcement: Welcome PHANTOM',
    excerpt: 'We are thrilled to announce the signing of PHANTOM, the rising star from the Korean scene.',
    category: 'Roster',
    author: 'Mike Johnson',
    date: '2024-12-25',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop',
    featured: false,
  },
  {
    id: 3,
    title: 'Partnership with TechGiant Gaming Peripherals',
    excerpt: 'OFS.gg partners with TechGiant to bring exclusive gaming gear to our community.',
    category: 'Partnership',
    author: 'Emily Davis',
    date: '2024-12-22',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop',
    featured: false,
  },
  {
    id: 4,
    title: 'Behind the Scenes: Training Camp Insights',
    excerpt: 'Get an exclusive look at how our players prepare for major tournaments.',
    category: 'Feature',
    author: 'Alex Wong',
    date: '2024-12-20',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=600&h=400&fit=crop',
    featured: false,
  },
];

const NewsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
        featuredRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const cards = gridRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featuredArticle = newsArticles.find((a) => a.featured);
  const regularArticles = newsArticles.filter((a) => !a.featured);

  return (
    <section
      ref={sectionRef}
      id="news"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-neon-purple/5 blur-[150px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="font-orbitron text-sm uppercase tracking-[0.3em] text-neon-purple mb-4 block">
            Stay Updated
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">LATEST </span>
            <span className="text-neon-magenta text-glow-magenta">NEWS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Catch up on the latest updates, match results, and announcements from the OFS.gg universe.
          </p>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div
            ref={featuredRef}
            className="group relative mb-12 rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500"
          >
            <div className="flex flex-col lg:flex-row">
              <div className="relative lg:w-1/2 h-64 lg:h-auto min-h-[300px] overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent lg:hidden" />
                
                {/* Featured badge */}
                <div className="absolute top-4 left-4 px-4 py-2 bg-neon-magenta/90 rounded-full">
                  <span className="font-orbitron text-xs font-bold text-white uppercase">
                    Featured
                  </span>
                </div>
              </div>

              <div className="lg:w-1/2 p-6 lg:p-10 flex flex-col justify-center bg-card/50 backdrop-blur-sm">
                <span className="font-orbitron text-xs text-primary uppercase tracking-wider mb-3">
                  {featuredArticle.category}
                </span>
                <h3 className="font-orbitron text-2xl lg:text-3xl font-bold text-foreground group-hover:text-primary transition-colors mb-4">
                  {featuredArticle.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-2">
                    <User size={14} className="text-primary" />
                    {featuredArticle.author}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={14} className="text-neon-magenta" />
                    {new Date(featuredArticle.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <button className="inline-flex items-center gap-2 text-primary hover:text-neon-magenta transition-colors font-orbitron text-sm uppercase tracking-wider group/btn">
                  Read More
                  <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Article Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularArticles.map((article) => (
            <article
              key={article.id}
              className="group relative bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-border/50 hover:border-neon-purple/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-secondary/80 backdrop-blur-sm rounded-full border border-border/50">
                  <span className="font-orbitron text-xs text-primary uppercase">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-orbitron text-lg font-bold text-foreground group-hover:text-neon-purple transition-colors mb-3 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(article.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl border border-neon-purple/30" />
            </article>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <button className="btn-neon text-xs">
            View All News
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
