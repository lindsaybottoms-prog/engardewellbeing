import { Link } from 'wouter';
import { Mic, ArrowRight, Radio, Newspaper, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar, Footer, PageHero, FadeIn } from '@/components/layout';

const MEDIA: {
  type: 'Podcast' | 'Press' | 'Broadcast';
  title: string;
  outlet: string;
  date: string;
  url?: string;
}[] = [
  // Add entries here as coverage comes in. Examples:
  // { type: 'Podcast', title: 'Episode title', outlet: 'Podcast name', date: 'Month Year', url: 'https://...' },
  // { type: 'Press', title: 'Article headline', outlet: 'Publication name', date: 'Month Year', url: 'https://...' },
  // { type: 'Broadcast', title: 'Segment or programme title', outlet: 'Channel / station', date: 'Month Year' },
];

const MEDIA_ICON = {
  Podcast: Headphones,
  Press: Newspaper,
  Broadcast: Radio,
} as const;

const TOPICS = [
  'Women in sport',
  'Inclusive sport and policy',
  'Athlete wellbeing',
  'Sport, health and physical activity',
  'Fencing performance and development',
  'Research-informed practice',
  'Translating evidence into action',
  'Physical activity and health inequalities',
];

const FORMATS = [
  {
    title: 'Keynote Talks',
    desc: 'Engaging, evidence-informed presentations for conferences, sector events and professional networks, tailored to your audience and theme.',
  },
  {
    title: 'Workshops',
    desc: 'Interactive sessions that help teams and organisations engage with research, explore challenges and develop practical approaches.',
  },
  {
    title: 'Panel Participation',
    desc: 'Contributing expert insight to panels and roundtables on sport, physical activity, wellbeing, inclusion and policy.',
  },
  {
    title: 'Advisory Sessions',
    desc: 'Focused advisory input for leadership teams, boards or project groups navigating specific challenges in sport or health.',
  },
];

export default function Speaking() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <PageHero
        label="Speaking & Workshops"
        title="Speaking, workshops and advisory sessions"
        subtitle="Available for talks, workshops, panels and advisory sessions, tailored to your audience and context."
      />

      {/* Image banner */}
      <div className="w-full h-56 md:h-72 overflow-hidden">
        <img
          src="/images/speaking-bg.png"
          alt="Speaking venue"
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-14">

            {/* Topics */}
            <FadeIn>
              <div className="bg-card border border-border rounded-xl p-8">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-9 h-9 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                    <Mic className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-semibold font-sans text-foreground">Topics I speak on</h2>
                </div>
                <ul className="space-y-3">
                  {TOPICS.map((topic, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Formats */}
            <FadeIn delay={0.1} className="space-y-4">
              <h2 className="text-xl font-display font-semibold mb-2">Formats and sessions</h2>
              {FORMATS.map((format, i) => (
                <div
                  key={i}
                  data-testid={`card-format-${i}`}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h3 className="text-sm font-semibold font-sans mb-2 text-foreground">{format.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{format.desc}</p>
                </div>
              ))}
            </FadeIn>
          </div>

          {/* Video */}
          <FadeIn delay={0.12} className="mt-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Example session</p>
              <h2 className="text-xl font-display font-semibold mb-5">See Lindsay in action</h2>
              <div className="relative w-full rounded-xl overflow-hidden border border-border shadow-sm" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src="https://www.youtube.com/embed/fpIGloCcKqU"
                  title="Lindsay Bottoms — example workshop delivery"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </FadeIn>

          {/* Who for */}
          <FadeIn delay={0.15} className="mt-12">
            <div className="bg-primary/6 border border-primary/12 rounded-xl p-8">
              <h3 className="text-sm font-semibold font-sans uppercase tracking-widest text-primary mb-5">Who I work with</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Sport organisations',
                  'Universities and higher education',
                  'Charities and voluntary sector',
                  'Governing bodies',
                  'Professional networks',
                  'Health and public health partners',
                  'Policy organisations',
                  'Research institutes',
                ].map((org, i) => (
                  <span
                    key={i}
                    className="text-sm px-4 py-1.5 rounded-full bg-background border border-border text-foreground/80"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Media & Press */}
      {MEDIA.length > 0 && (
        <section className="py-12 md:py-16 border-t border-border">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Media &amp; Press</p>
              <h2 className="text-xl font-display font-semibold mb-8">In the media</h2>
            </FadeIn>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MEDIA.map((item, i) => {
                const Icon = MEDIA_ICON[item.type];
                const inner = (
                  <div className="bg-card border border-border rounded-xl p-6 h-full flex flex-col gap-3 hover:border-primary/40 transition-colors">
                    <div className="flex items-center gap-2 text-primary">
                      <Icon className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-widest">{item.type}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground leading-snug">{item.title}</p>
                    <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
                      <span>{item.outlet}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                );
                return (
                  <FadeIn key={i} delay={i * 0.05}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                        {inner}
                      </a>
                    ) : inner}
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-foreground text-background py-14">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-2xl font-display font-semibold mb-4 text-background">Book Lindsay for your event</h2>
            <p className="text-background/60 mb-8 leading-relaxed">
              Sessions can be tailored to your organisation, audience and format. Get in touch to discuss availability and topic.
            </p>
            <Link href="/contact">
              <Button
                data-testid="button-speaking-contact"
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md group"
              >
                Make an enquiry
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
