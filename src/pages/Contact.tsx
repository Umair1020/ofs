import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Phone, Send, CheckCircle, Twitter, Twitch, Youtube, Instagram, MessageCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import { Helmet } from "react-helmet-async";


const Contact = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 }
      );

      gsap.fromTo(
        infoRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 }
      );
    });

    return () => ctx.revert();
  }, []);
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch("https://saltnpepper.spotcommglobal.com/contact_mail.php", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(formData),
});


    const data = await res.json();

    if (data.success) {
      setIsSubmitted(true);

      gsap.fromTo(
        ".success-message",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
    } else {
      alert(data.message || "Failed to send message");
    }
  } catch (err) {
    alert("Server error. Please try again later.");
  }
};

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
    
  //   gsap.to(formRef.current, {
  //     scale: 0.95,
  //     duration: 0.1,
  //     yoyo: true,
  //     repeat: 1,
  //     onComplete: () => {
  //       setIsSubmitted(true);
  //       gsap.fromTo(
  //         '.success-message',
  //         { scale: 0, opacity: 0 },
  //         { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
  //       );
  //     },
  //   });
  // };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-[#1DA1F2] hover:border-[#1DA1F2]' },
    { icon: Twitch, href: '#', label: 'Twitch', color: 'hover:text-[#9146FF] hover:border-[#9146FF]' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-[#FF0000] hover:border-[#FF0000]' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-[#E4405F] hover:border-[#E4405F]' },
    { icon: MessageCircle, href: '#', label: 'Discord', color: 'hover:text-[#5865F2] hover:border-[#5865F2]' },
  ];

  return (
    <Layout>
      <Helmet>
  <title>Contact Offstrike (OFS) | Esports Events & Partnerships</title>
  <meta name="description" content="Contact Offstrike (OFS) for esports events, tournament participation, partnerships, sponsorships, and global gaming collaborations." />
</Helmet>

      <section className="relative min-h-screen pt-32 pb-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

        <div className="relative z-10 container mx-auto px-4">
          {/* Header */}
          <div ref={titleRef} className="text-center mb-16">
            <span className="inline-block px-4 py-1 mb-4 text-xs font-orbitron uppercase tracking-widest text-primary border border-primary/30 rounded-full">
              Get in Touch
            </span>
            <h1 className="font-orbitron text-4xl md:text-6xl font-black mb-6">
              <span className="text-foreground">CONTACT</span>{' '}
              <span className="text-neon-magenta text-glow-magenta">US</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions? Want to partner with us? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="relative">
              {!isSubmitted ? (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-8"
                >
                  <h2 className="font-orbitron text-2xl font-bold mb-6">Send a Message</h2>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-2">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="input-neon w-full text-black p-4 rounded-sm"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="input-neon w-full text-black p-4 rounded-sm"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">Subject</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="input-neon w-full text-black p-4 rounded-sm border-2 border-gray-700"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="partnership">Partnership</option>
                        <option value="recruitment">Join the Team</option>
                        <option value="media">Media Inquiry</option>
                        <option value="support">Support</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="input-neon w-full text-black p-4 rounded-sm resize-none"
                        placeholder="Your message..."
                      />
                    </div>

                    <button type="submit" className="btn-neon w-full flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-primary/50 rounded-tl-2xl" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-neon-magenta/50 rounded-tr-2xl" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-neon-magenta/50 rounded-bl-2xl" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-primary/50 rounded-br-2xl" />
                </form>
              ) : (
                <div className="success-message bg-card/50 backdrop-blur-sm rounded-2xl border border-primary/50 p-12 text-center">
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h2 className="font-orbitron text-2xl  font-bold mb-4 text-foreground">Message Sent!</h2>
                  <p className="text-muted-foreground mb-6">
                    Thanks for reaching out. We'll get back to you within 24-48 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="btn-neon"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div ref={infoRef} className="space-y-8">
              {/* Info Cards */}
              <div className="grid grid-cols-1 gap-4">
                <div className="group flex items-center gap-4 p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">marketing@ofs.gg</p>
                  </div>
                </div>

                <div className="group flex items-center gap-4 p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-neon-magenta/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-neon-magenta/20 flex items-center justify-center group-hover:bg-neon-magenta/30 transition-colors">
                    <MapPin className="w-6 h-6 text-neon-magenta" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">Karachi, Pakistan</p>
                  </div>
                </div>

                <div className="group flex items-center gap-4 p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-neon-purple/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-neon-purple/20 flex items-center justify-center group-hover:bg-neon-purple/30 transition-colors">
                    <Phone className="w-6 h-6 text-neon-purple" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">+923312440278</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50">
                <h3 className="font-orbitron text-lg font-bold mb-4">Follow Us</h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className={`w-12 h-12 rounded-lg border border-border flex items-center justify-center text-muted-foreground transition-all duration-300 ${social.color}`}
                    >
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="p-6 bg-gradient-to-br from-primary/10 to-neon-magenta/10 rounded-xl border border-primary/30">
                <h3 className="font-orbitron text-lg font-bold mb-2">Stay Updated</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Subscribe to our newsletter for the latest news and updates.
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="input-neon flex-1 rounded-sm text-black px-4 "
                  />
                  <button className="btn-neon px-4">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
