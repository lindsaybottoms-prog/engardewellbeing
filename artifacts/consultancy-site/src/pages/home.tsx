import { Link } from 'wouter';
import { ArrowRight, FlaskConical, Users, Heart, Shield, Mic, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar, Footer, FadeIn } from '@/components/layout';
import { motion } from 'framer-motion';

const FEATURE_CARDS = [
  {
    icon: <FlaskConical className="w-5 h-5" />,
    title: 'Research & Evaluation',
    desc: 'Designing studies, evaluating programmes, analysing evidence and translating findings into clear, actionable recommendations.',
    href: '/services',
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Sport, Inclusion & Policy',
    desc: 'Supporting organisations with inclusive sport, gender equity, athlete experience, consultation and evidence-informed policy development.',
    href: '/services',
  },
  {
    icon: <Heart className="w-5 h-5" />,
    title: 'Wellbeing & Performance',
    desc: 'Helping sport and health organisations understand wellbeing, participation barriers, performance environments and physical activity.',
    href: '/services',
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: 'Workplace Wellbeing',
    desc: 'Wellbeing talks, motivational sessions, health checks, employee surveys and workshops. Evidence-based support for businesses and their teams.',
    href: '/services',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Fencing Performance',
    desc: 'Specialist expertise in fencing research, athlete experience and evidence-informed development within the sport.',
    href: '/services',
  },
  {
    icon: <Mic className="w-5 h-5" />,
    title: 'Speaking & Workshops',
    desc: 'Talks, workshops and advisory sessions for sport organisations, universities, charities, professional bodies and events.',
    href: '/speaking',
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[92dvh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.png"
            alt="Sport performance"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="container relative z-10 mx-auto px-6 md:px-10 max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold uppercase tracking-widest text-primary mb-6"
            >
              En Garde Wellbeing
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl font-display font-semibold leading-tight tracking-tight mb-7 text-foreground"
            >
              Evidence-informed consultancy for sport, physical activity and wellbeing
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl"
            >
              Supporting organisations to improve participation, inclusion, performance and wellbeing through research-informed practice.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact">
                <Button
                  data-testid="button-work-with-me"
                  size="lg"
                  className="h-12 px-7 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md group"
                >
                  Work with me
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  data-testid="button-learn-more"
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 rounded-md border-border"
                >
                  About Lindsay
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="bg-primary/6 border-y border-primary/12 py-12">
        <div className="container mx-auto px-6 md:px-10 max-w-4xl">
          <FadeIn>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed text-center">
              Professor Lindsay Bottoms provides consultancy, research and advisory support across sport, physical activity, health and wellbeing. Her work combines academic expertise, applied research, policy experience and international sport insight to help organisations understand challenges, evaluate programmes and create meaningful change.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* World Championship achievement */}
      <section className="py-16 md:py-24 bg-foreground text-background overflow-hidden">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Lived Experience in Elite Sport</p>
              <h2 className="text-3xl md:text-4xl font-display font-semibold leading-tight mb-5 text-background">
                Current Women's Veteran Épée Team World Champions
              </h2>
              <p className="text-background/65 leading-relaxed mb-6">
                Lindsay brings first-hand understanding of what it takes to compete and succeed at world level. As part of the current Women's Veteran Épée Team World Champions, her consultancy work is informed by the realities of elite sport, not just the research behind it.
              </p>
              <p className="text-background/50 text-sm leading-relaxed">
                This lived experience shapes how Lindsay works with athletes, coaches and organisations, combining academic rigour with the perspective of someone who has stood on the podium.
              </p>
            </FadeIn>
            <FadeIn delay={0.12} className="relative">
              <div className="rounded-xl overflow-hidden">
                <img
                  src="/images/world-champions.png"
                  alt="GB Women's Veteran Epee World Championship Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg shadow-lg">
                World Champions
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6 md:px-10">
          <FadeIn className="mb-14 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-3 text-foreground">
              Areas of consultancy
            </h2>
            <p className="text-muted-foreground">
              Expertise across research, sport science, inclusion and public engagement, delivered with rigour and clarity.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_CARDS.map((card, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <Link href={card.href}>
                  <div
                    data-testid={`card-service-${i}`}
                    className="group bg-card border border-border rounded-xl p-7 h-full flex flex-col hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-md bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                      {card.icon}
                    </div>
                    <h3 className="text-base font-semibold font-sans mb-2 text-foreground">{card.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{card.desc}</p>
                    <div className="mt-5 flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowRight className="ml-1 w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-foreground text-background py-16">
        <div className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl">
          <FadeIn className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-3 text-background">
              Interested in working together?
            </h2>
            <p className="text-background/60 leading-relaxed">
              Whether you need research support, advisory input, a speaker or a collaborative partner, get in touch to discuss how I can help.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="shrink-0">
            <Link href="/contact">
              <Button
                data-testid="button-contact-cta"
                size="lg"
                className="h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md"
              >
                Contact Lindsay
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
