import { Link } from 'wouter';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar, Footer, PageHero, FadeIn } from '@/components/layout';

const EXPERTISE = [
  'Sport, exercise and health research',
  'Women and girls in sport',
  'Gender equity and inclusion',
  'Fencing performance and development',
  'Athlete wellbeing',
  'Physical activity and health',
  'Research strategy and evaluation',
  'Policy consultation and impact',
];

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <PageHero
        label="About"
        title="Professor Lindsay Bottoms"
        subtitle="Applied sport, exercise and health researcher, bringing together academic rigour, policy insight and lived experience in sport."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <div className="grid lg:grid-cols-5 gap-14 items-start">

            <div className="lg:col-span-3 space-y-6">
              <FadeIn>
                <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
                  Professor Lindsay Bottoms is an applied sport, exercise and health researcher with over 20 years' experience in higher education. She holds a PhD in Exercise Physiology from Coventry University (2008) and has built a career spanning sport science, applied research, policy engagement and professional consultancy.
                </p>
              </FadeIn>
              <FadeIn delay={0.05}>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Her consultancy work draws on academic expertise, applied research methods, policy engagement and lived experience as a current international fencer. As a member of the current Women's Veteran Épée Team World Champions, Lindsay brings an athlete's perspective to every engagement, alongside the rigour of an academic researcher.
                </p>
              </FadeIn>
              <FadeIn delay={0.08}>
                <div className="flex items-start gap-3 bg-primary/8 border border-primary/20 rounded-lg px-5 py-4">
                  <span className="text-primary text-lg mt-0.5">&#x2764;</span>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    <strong className="font-semibold text-foreground">Current Women's Veteran Épée Team World Champion</strong>, GB Fencing, FIE World Championships
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-base text-muted-foreground leading-relaxed">
                  She has particular expertise in women in sport, fencing research, athlete wellbeing, physical activity and health, research impact, policy development and evaluation. Lindsay works with organisations to generate evidence, inform decision-making and support practical change.
                </p>
              </FadeIn>
              <FadeIn delay={0.12}>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Lindsay has lived experience of managing Crohn's disease alongside international fencing, academic leadership and family life. This perspective informs her interest in supporting inclusive approaches to sport, health and wellbeing, and her understanding of the real barriers people face in staying active and well.
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <div className="pt-4">
                  <Link href="/contact">
                    <Button
                      data-testid="button-about-contact"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md group"
                    >
                      Get in touch
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <FadeIn delay={0.05}>
                <div className="rounded-xl overflow-hidden aspect-[4/5]">
                  <img
                    src="/images/lindsay-bottoms.jpg"
                    alt="Professor Lindsay Bottoms"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="bg-card border border-border rounded-xl p-8">
                  <h3 className="text-sm font-semibold font-sans uppercase tracking-widest text-muted-foreground mb-6">
                    Areas of Expertise
                  </h3>
                  <ul className="space-y-3">
                    {EXPERTISE.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span className="text-sm text-foreground/80 leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              <FadeIn delay={0.15}>
                <div className="bg-card border border-border rounded-xl p-8">
                  <h3 className="text-sm font-semibold font-sans uppercase tracking-widest text-muted-foreground mb-6">
                    Professional Standing
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'PhD, Exercise Physiology, Coventry University (2008)',
                      'Fellow, Chartered Association of Sport and Exercise Sciences (CASES)',
                      'Accredited Sport and Exercise Scientist (CASES)',
                      'Certified Strength and Conditioning Specialist (CSCS)',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span className="text-sm text-foreground/80 leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Infographic CV */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">At a glance</p>
            <h2 className="text-2xl font-display font-semibold mb-8">Profile overview</h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <a
              href="/images/infographic-cv.png"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
              aria-label="View full profile infographic"
            >
              <img
                src="/images/infographic-cv.png"
                alt="Professor Lindsay Bottoms — profile infographic showing expertise, services, qualifications and projects"
                className="w-full h-auto"
              />
            </a>
            <div className="flex items-center justify-center gap-4 mt-4">
              <p className="text-xs text-muted-foreground">Click image to open full size</p>
              <a href="/images/infographic-cv.png" download="Lindsay-Bottoms-Profile.png">
                <Button variant="outline" size="sm" className="rounded-md gap-2">
                  <Download className="w-3.5 h-3.5" />
                  Download profile
                </Button>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/6 border-t border-primary/12 py-16">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-2xl font-display font-semibold mb-4">Want to know more?</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Find out how Lindsay's expertise can support your organisation's work in sport, health, wellbeing and inclusion.
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              <Link href="/services">
                <Button data-testid="button-view-services" variant="outline" className="rounded-md">View Services</Button>
              </Link>
              <Link href="/contact">
                <Button data-testid="button-contact-from-about" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">Contact Lindsay</Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
