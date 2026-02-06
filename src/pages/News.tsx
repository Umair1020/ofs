import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import Layout from '@/components/Layout';
import { Helmet } from "react-helmet-async";


gsap.registerPlugin(ScrollTrigger);

const newsArticles = [
  {
    id: 1,
    title: 'Offstrike Additional Information',
    excerpt: 'Everything you need to know about Offstrike.',
    image: "/banner.png",
    category: 'Tournament',
    author: 'Alex Turner',
    date: '2025-12-15',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: 2,
    title: 'New Partnership Announcement: Major Sponsor Joins OFS',
    excerpt: 'We are thrilled to announce a groundbreaking partnership that will elevate our competitive gaming capabilities.',
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&h=400&fit=crop',
    category: 'Announcement',
    author: 'Sarah Chen',
    date: '2024-11-25',
    readTime: '3 min read',
    featured: false,
  },
  {
    id: 3,
    title: 'Player Spotlight: Phantom\'s Journey to Pro',
    excerpt: 'From casual gamer to team captain — follow Alex "Phantom" Chen\'s inspiring rise through the competitive ranks.',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=600&h=400&fit=crop',
    category: 'Feature',
    author: 'Mike Johnson',
    date: '2024-11-22',
    readTime: '8 min read',
    featured: false,
  },
  {
    id: 4,
    title: 'Upcoming CS2 Tournament: What to Expect',
    excerpt: 'A deep dive into our preparation strategy and the formidable opponents we\'ll face in the Winter Invitational.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    category: 'Preview',
    author: 'Emily Park',
    date: '2024-11-20',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 5,
    title: 'Behind the Scenes: Our Training Facility Tour',
    excerpt: 'Take an exclusive look inside the state-of-the-art training facility where champions are made.',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=600&h=400&fit=crop',
    category: 'Feature',
    author: 'David Kim',
    date: '2024-11-18',
    readTime: '4 min read',
    featured: false,
  },
  {
    id: 6,
    title: 'Community Highlights: Best Moments from Fan Events',
    excerpt: 'Relive the best moments from our recent community meetup and see what our amazing fans had to say.',
    image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=600&h=400&fit=crop',
    category: 'Community',
    author: 'Lisa Wang',
    date: '2024-11-15',
    readTime: '5 min read',
    featured: false,
  },
];

const News = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo(
        featuredRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
      );

      gsap.fromTo(
        '.news-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const featuredArticle = newsArticles.find((a) => a.featured);
  const otherArticles = newsArticles.filter((a) => !a.featured);

  return (
    <Layout>
      <Helmet>
  <title>Offstrike News | Esports Updates & CS2 Tournament Highlights</title>
  <meta name="description" content="Stay updated with Offstrike (OFS) esports news, CS2 tournament highlights, team announcements, and global competitive gaming updates." />
</Helmet>

      <section className="relative min-h-screen pt-32 pb-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

        <div className="relative z-10 container mx-auto px-4">
          {/* Header */}
          <div ref={titleRef} className="text-center mb-16">
            <span className="inline-block px-4 py-1 mb-4 text-xs font-orbitron uppercase tracking-widest text-primary border border-primary/30 rounded-full">
              Stay Updated
            </span>
            <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-6">
              <span className="text-foreground">LATEST</span>{' '}
              <span className="text-neon-magenta text-glow-magenta">NEWS</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Stay in the loop with tournament updates, team announcements, and exclusive content.
            </p>
          </div>

          {/* Featured Article */}
          {featuredArticle && (
            <div
              ref={featuredRef}
              className="group relative mb-12 bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row">
                <div className="relative lg:w-1/2 h-50 lg:h-auto overflow-hidden image">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/80 lg:bg-gradient-to-l btn-neon-purple-text" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-primary rounded-full text-xs font-orbitron font-bold text-primary-foreground btn-neon-purple-text text-dark">
                    Featured
                  </span>
                </div>

                <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                  <span className="inline-block w-fit px-3 py-1 mb-4 bg-neon-magenta/20 border border-neon-magenta/50 rounded-full text-xs font-orbitron text-neon-magenta">
                    {featuredArticle.category}
                  </span>
                  <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-muted-foreground mb-6">{featuredArticle.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    {/* <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {featuredArticle.author}
                    </span> */}
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(featuredArticle.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredArticle.readTime}
                    </span>
                  </div>
                  <Link to="/news/information">
                  <button className="btn-neon w-fit flex items-center gap-2">
                    Read More
                    {/* <ArrowRight className="w-4 h-4" /> */}
                  </button>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* News Grid */}
         

          {/* Load More */}
          {/* <div className="text-center mt-12">
            <button className="btn-neon btn-neon-magenta">
              Load More Articles
            </button>
          </div> */}
        </div>
      </section>
    </Layout>
  );
};

export default News;
