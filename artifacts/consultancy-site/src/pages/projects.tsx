import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Navbar, Footer, PageHero, FadeIn } from '@/components/layout';

const PROJECTS: { tag: string; title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    tag: 'Policy & Consultation',
    title: 'British Fencing: Policy and Consultation Work',
    body: 'Research and consultation to support evidence-informed policy development and inclusive practice within fencing. Work includes stakeholder engagement, evidence synthesis and practical recommendations for the governing body.',
  },
  {
    tag: 'Women in Sport',
    title: 'Women in Sport and High-Performance Pathways',
    body: 'Research and advisory work exploring barriers, opportunities and progression routes for women in sport. This includes work on gender equity, coaching environments, athlete experience and systemic change.',
  },
  {
    tag: 'Knowledge Exchange',
    title: 'Fencing Science and Knowledge Exchange',
    body: 'Research translation through fencing-specific networks, applied projects and knowledge exchange activities. Bridging academic sport science with the practical needs of fencing coaches, athletes and administrators. Lindsay serves as Chair of the International Fencing Research Committee (IFRC), the global body dedicated to advancing research in fencing.',
    link: { href: 'https://the-ifrc.com/', label: 'International Fencing Research Committee' },
  },
  {
    tag: 'Health & Wellbeing',
    title: 'Physical Activity, Health and Wellbeing Research',
    body: 'Work exploring physical activity, health inequalities, clinical populations and wellbeing, contributing to the evidence base that informs how organisations and practitioners promote active, healthy lives.',
  },
];

const PUBLICATIONS = [
  {
    title: 'Experimental and quantitative observational research in fencing and wheelchair fencing: A scoping review',
    journal: 'PLOS One',
    year: '2026',
    doi: 'https://doi.org/10.1371/journal.pone.0350383',
  },
  {
    title: 'Injury patterns and cumulative injury burden among U.S. competitive fencers: A survey',
    journal: 'PLOS One',
    year: '2026',
    doi: 'https://doi.org/10.1371/journal.pone.0344263',
  },
  {
    title: 'Vibrational exercise for Crohn\'s to observe response (VECTOR): Protocol for a randomized controlled trial',
    journal: 'PLOS ONE',
    year: '2025',
    doi: 'https://doi.org/10.1371/journal.pone.0319685',
  },
  {
    title: 'Comparing positive versus negative intrinsic rewards for predicting physical activity habit strength and frequency during a period of high stress',
    journal: 'Applied Psychology: Health and Well-Being',
    year: '2025',
    doi: 'https://doi.org/10.1111/aphw.12650',
  },
  {
    title: 'Health Benefits of Montmorency Tart Cherry Juice Supplementation in Adults with Mild to Moderate Ulcerative Colitis: A Placebo Randomized Controlled Trial',
    journal: 'Life',
    year: '2025',
    doi: 'https://doi.org/10.3390/life15020306',
  },
  {
    title: 'Thermoregulatory demands of épée fencing during competition',
    journal: 'Temperature',
    year: '2024',
    doi: 'https://doi.org/10.1080/23328940.2024.2389587',
  },
  {
    title: 'Perceptions, behaviours and barriers towards exercise practices in inflammatory bowel disease',
    journal: 'PLOS ONE',
    year: '2024',
    doi: 'https://doi.org/10.1371/journal.pone.0299228',
  },
  {
    title: 'The Participation of Trans Women in Competitive Fencing and Implications on Fairness: A Physiological Perspective Narrative Review',
    journal: 'Sports',
    year: '2023',
    doi: 'https://doi.org/10.3390/sports11070133',
  },
  {
    title: 'Temporal demands of elite fencing',
    journal: 'PLOS ONE',
    year: '2023',
    doi: 'https://doi.org/10.1371/journal.pone.0285033',
  },
  {
    title: 'Effects of exercise on obsessive-compulsive disorder symptoms: a systematic review and meta-analysis',
    journal: 'International Journal of Psychiatry in Clinical Practice',
    year: '2023',
    doi: 'https://doi.org/10.1080/13651501.2022.2151474',
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <PageHero
        label="Projects & Impact"
        title="Selected work and impact"
        subtitle="A selection of projects and areas of work, spanning research, policy, sport science and applied consultancy."
      />

      {/* Image banner */}
      <div className="w-full h-52 md:h-64 overflow-hidden">
        <img
          src="/images/research-bg.png"
          alt="Research and sport science"
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  data-testid={`card-project-${i}`}
                  className="bg-card border border-border rounded-xl p-8 h-full flex flex-col"
                >
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 px-3 py-1 rounded-full mb-5 w-fit">
                    {project.tag}
                  </span>
                  <h3 className="text-base font-semibold font-sans mb-3 text-foreground leading-snug">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{project.body}</p>
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {project.link.label}
                    </a>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2} className="mt-10">
            <div className="bg-muted/50 border border-border rounded-xl p-7 text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground font-medium">Note:</strong> Further project details and selected examples can be shared on request, depending on confidentiality and project context. Please get in touch to discuss specific areas of interest.
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Publications */}
      <section className="bg-muted/40 border-t border-border py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-5xl">
          <FadeIn className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Research Outputs</p>
                <h2 className="text-2xl md:text-3xl font-display font-semibold">Selected publications</h2>
              </div>
              <a
                href="https://orcid.org/0000-0003-4632-3764"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
              >
                View full list on ORCID
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </FadeIn>

          <div className="space-y-3">
            {PUBLICATIONS.map((pub, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <a
                  href={pub.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 bg-card border border-border rounded-xl px-6 py-5 hover:border-primary/40 hover:shadow-sm transition-all duration-200"
                >
                  <div className="shrink-0 mt-0.5 w-10 h-10 rounded-md bg-primary/8 text-primary flex items-center justify-center text-xs font-bold font-sans group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                    {pub.year}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-medium text-foreground leading-snug mb-1 group-hover:text-primary transition-colors">
                      {pub.title}
                    </p>
                    <p className="text-xs text-muted-foreground italic">{pub.journal}</p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/50 group-hover:text-primary shrink-0 mt-1 transition-colors" />
                </a>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3} className="mt-8 text-center">
            <a
              href="https://orcid.org/0000-0003-4632-3764"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View all 70+ publications on ORCID
            </a>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background py-14">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-2xl font-display font-semibold mb-4 text-background">Interested in a collaboration?</h2>
            <p className="text-background/60 mb-8 leading-relaxed">
              Lindsay is open to new research partnerships, evaluation projects and advisory work across sport, health and wellbeing.
            </p>
            <Link href="/contact">
              <Button
                data-testid="button-projects-contact"
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md"
              >
                Get in Touch
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
