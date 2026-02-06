import { Link } from 'react-router-dom';
import { Twitter, Twitch, Youtube, Instagram, MessageCircle, Facebook, X } from 'lucide-react';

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
    Social: [
      { name: 'Linkedin', href: 'https://www.linkedin.com/company/offstrike/' },
      { name: 'Instagram', href: 'https://www.instagram.com/offstrikegg?igsh=MXBubDNuczZiN2lobQ==' },
      { name: 'Facebook', href: 'https://www.facebook.com/share/17YqaiAh5i/?mibextid=wwXIfr' },
      { name: 'X', href: 'https://x.com/offstrikegg?s=11' },

      // { name: 'Fan Art', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
  };

  const socialLinks = [
    {
      src: '/linkedin.png',
      href: 'https://www.linkedin.com/company/offstrike/',
      label: 'Linkedin',
      className: 'hover:opacity-80'
    },
    {
      src: '/x.png',
      href: 'https://x.com/offstrikegg?s=11',
      label: 'X',
      className: 'hover:opacity-80'
    },
    {
      src: '/facebook.png',
      href: 'https://www.facebook.com/share/17YqaiAh5i/?mibextid=wwXIfr',
      label: 'Facebook',
      className: 'hover:opacity-80'
    },
    {
      src: '/instagram.png',
      href: 'https://www.instagram.com/offstrikegg?igsh=MXBubDNuczZiN2lobQ==',
      label: 'Instagram',
      className: 'hover:opacity-80'
    },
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
              OFFSTRIKE is the result of a powerful joint venture between two industry leaders, combining specialized knowledge to guarantee a premium event experience.
            </p>
            {/* Social Links */}
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  target='_blanke'
                  href={social.href}
                  aria-label={social.label}
                  className={`transition-all ${social.className}`}
                >
                  <img
                    src={social.src}
                    alt={social.label}
                    className="w-5 h-5 object-contain"
                  />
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
              Social
            </h4>
            <ul className="space-y-3">
              {footerLinks.Social.map((link) => (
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
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} OFS.gg All rights reserved.
          </p>
          {/* <p className="text-muted-foreground text-xs">
            Made with{' '}
            <span className="text-neon-magenta">♥</span> for the gaming community
          </p> */}
        </div>
      </div>


    </footer>
  );
};

export default Footer;
