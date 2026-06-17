import { Link } from 'wouter';
import { FlaskConical, Users, Heart, Shield, Mic, Building2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar, Footer, PageHero, FadeIn } from '@/components/layout';

const SERVICES = [
  {
    icon: <FlaskConical className="w-6 h-6" />,
    title: 'Research and Evaluation',
    body: 'I support organisations to design, deliver and interpret research and evaluation projects. This may include surveys, interviews, focus groups, evidence reviews, needs analyses, programme evaluation and impact reports.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Sport, Inclusion and Policy',
    body: 'I work with organisations to understand barriers to participation, develop inclusive approaches and use evidence to inform policy and practice.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Wellbeing in Sport',
    body: 'I help organisations explore and improve wellbeing in sporting environments, including the interaction between health, participation, performance, culture and support systems.',
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: 'Workplace Wellbeing',
    body: 'I support businesses and employers to understand and improve the health and wellbeing of their workforce. This includes wellbeing talks, motivational sessions on getting active, employee health checks, staff surveys and bespoke workshops. All sessions are grounded in evidence and tailored to your organisation and team.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Fencing Performance and Development',
    body: 'I provide specialist expertise in fencing research, athlete experience, performance environments and evidence-informed development within the sport.',
  },
  {
    icon: <Mic className="w-6 h-6" />,
    title: 'Speaking, Workshops and Advisory Work',
    body: 'I deliver talks, workshops and advisory sessions for sport organisations, universities, charities, professional bodies and events.',
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <PageHero
        label="Consultancy Services"
        title="What I offer"
        subtitle="Research-informed consultancy across sport, physical activity, wellbeing, inclusion and performance, tailored to your organisation's needs."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <div className="space-y-6">
            {SERVICES.map((service, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  data-testid={`card-service-detail-${i}`}
                  className="bg-card border border-border rounded-xl p-8 flex gap-6 group hover:border-primary/40 hover:shadow-sm transition-all duration-200"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-sans mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How to work together */}
      <section className="bg-muted/50 border-t border-border py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-10 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-2xl md:text-3xl font-display font-semibold mb-5">How we can work together</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Engagements can be short-term or ongoing, and are shaped around your specific goals and context. From a single advisory session to a longer research or evaluation project. I am flexible and practical in how I work.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Clients include sport organisations, universities, charities, health partners, governing bodies, policy organisations and businesses seeking to invest in staff wellbeing.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="bg-card border border-border rounded-xl p-8">
              <h3 className="text-sm font-semibold font-sans uppercase tracking-widest text-muted-foreground mb-5">Engagement types</h3>
              <ul className="space-y-3">
                {[
                  'One-off advisory consultations',
                  'Programme design and evaluation',
                  'Research partnerships',
                  'Evidence reviews and synthesis',
                  'Policy consultation and response',
                  'Keynotes, workshops and panels',
                  'Strategic advisory roles',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background py-14">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-2xl font-display font-semibold mb-4 text-background">Ready to discuss a project?</h2>
            <p className="text-background/60 mb-8 leading-relaxed">
              Get in touch to talk through your needs, with no obligation, just a conversation about what might be possible.
            </p>
            <Link href="/contact">
              <Button
                data-testid="button-services-contact"
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md group"
              >
                Contact Lindsay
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
