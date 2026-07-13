import React from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Mail, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects & Impact' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 md:px-10 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-tight group">
            <span className="font-display font-semibold text-base md:text-lg text-foreground group-hover:text-primary transition-colors">
              En Garde Wellbeing
            </span>
            <span className="text-xs text-muted-foreground font-sans tracking-wide hidden sm:block">
              Evidence-informed consultancy for sport, physical activity and wellbeing
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  location === link.href
                    ? 'text-primary bg-primary/8'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link href="/contact">
              <Button size="sm" className="rounded-md bg-primary text-primary-foreground hover:bg-primary/90 px-5">
                Get in Touch
              </Button>
            </Link>
          </div>

          <button
            data-testid="button-mobile-menu"
            className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-40 bg-background border-b border-border pt-20 pb-6 px-6 shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    location === link.href
                      ? 'text-primary bg-primary/8'
                      : 'text-foreground hover:bg-muted/60'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border mt-2">
                <Link href="/contact">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background/80 py-14 mt-0">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <p className="font-display font-semibold text-background text-lg mb-2">En Garde Wellbeing</p>
            <p className="text-sm text-background/60 leading-relaxed">
              Evidence-informed consultancy for sport, physical activity and wellbeing.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-background/40 mb-4">Navigation</p>
            <div className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-background/60 hover:text-background transition-colors py-0.5"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-background/40 mb-4">Contact</p>
            <div className="space-y-3">
              <a href="mailto:lindsay@engardewellbeing.co.uk" className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                lindsay@engardewellbeing.co.uk
              </a>
              <a href="https://uk.linkedin.com/in/lindsay-bottoms-a88253b6" target="_blank" rel="noopener noreferrer" data-testid="footer-link-linkedin" className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors">
                <Linkedin className="w-4 h-4 shrink-0" />
                LinkedIn profile
              </a>
              <p className="text-sm text-background/40">UK-based, national and international work</p>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 pt-8 space-y-2 text-center text-xs text-background/30">
          <p>En Garde Wellbeing is an independent consultancy led by Professor Lindsay Bottoms. Consultancy work is undertaken separately from her university role unless explicitly stated otherwise.</p>
          <p>&copy; {new Date().getFullYear()} Prat Bottoms Ltd. All rights reserved. En Garde Wellbeing is a trading name of Prat Bottoms Ltd.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  label,
  title,
  subtitle,
}: {
  label?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-foreground text-background">
      <div className="container mx-auto px-6 md:px-10 max-w-3xl">
        {label && (
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">{label}</p>
        )}
        <h1 className="text-4xl md:text-5xl font-display font-semibold leading-tight mb-5 text-background">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-background/65 leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
