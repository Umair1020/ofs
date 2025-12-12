import { Link } from 'react-router-dom';
import { Twitter, Twitch, Youtube, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Contact', href: '/contact' },
    ],
    esports: [
      { name: 'Tournaments', href: '/events' },
      { name: 'Teams', href: '/about' },
      { name: 'Standings', href: '#' },
      { name: 'Schedule', href: '/events' },
    ],
    community: [
      { name: 'Discord', href: '#' },
      { name: 'Forums', href: '#' },
      { name: 'Merch Store', href: '#' },
      { name: 'Fan Art', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-[#1DA1F2]' },
    { icon: Twitch, href: '#', label: 'Twitch', color: 'hover:text-[#9146FF]' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-[#FF0000]' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-[#E4405F]' },
    { icon: MessageCircle, href: '#', label: 'Discord', color: 'hover:text-[#5865F2]' },
  ];

  return (
    <footer className="relative bg-card/50 border-t border-border/50">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="font-orbitron text-3xl font-black">
                 <img src="/logo.png" className="logo" />
              </span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              The ultimate eSports hub where champions are made and legends are born. Join our community today.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`text-muted-foreground transition-colors ${social.color}`}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-orbitron text-sm font-bold text-foreground mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold text-foreground mb-4 uppercase tracking-wider">
              eSports
            </h4>
            <ul className="space-y-3">
              {footerLinks.esports.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold text-foreground mb-4 uppercase tracking-wider">
              Community
            </h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold text-foreground mb-4 uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} OFS. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Made with{' '}
            <span className="text-neon-magenta">♥</span> for the gaming community
          </p>
        </div>
      </div>

   
    </footer>
  );
};

export default Footer;
