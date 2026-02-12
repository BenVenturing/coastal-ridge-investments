import Image from "next/image";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Container } from "../components/Container";
import { CTASection } from "../components/CTASection";
import { FAQ } from "../components/FAQ";
import { MediaGrid } from "../components/MediaGrid";
import { ProjectCard } from "../components/ProjectCard";
import { Section } from "../components/Section";
import { StatStrip } from "../components/StatStrip";
import { Stepper } from "../components/Stepper";
import { Testimonial } from "../components/Testimonial";
import { home, projects, site, stats } from "../content";

export default function HomePage() {
  return (
    <div className="bg-mist">
      <Container className="pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <Badge>{home.hero.eyebrow}</Badge>
            <h1 className="text-4xl md:text-6xl font-display leading-tight">
              {home.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-slate max-w-xl">
              {home.hero.subhead}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href={site.primaryCta.href}>{site.primaryCta.label}</Button>
              <Button variant="secondary" href={site.secondaryCta.href}>
                {site.secondaryCta.label}
              </Button>
            </div>
            <ul className="space-y-2 text-sm text-slate">
              {home.hero.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -top-10 right-6 hidden h-24 w-24 rounded-full bg-seafoam/40 blur-2xl md:block" />
            <div className="overflow-hidden rounded-3xl bg-sand shadow-lift">
              {/* Recommended final image size: 1200x1400 */}
              <Image
                src={home.hero.image}
                alt="Coastal resort view"
                width={1200}
                height={1400}
                className="h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-16">
        <StatStrip stats={stats} />
      </Container>

      <Container>
        <Section
          id="projects"
          eyebrow="Investment platforms"
          title={home.services.title}
          description={home.services.description}
        >
          <div className="grid gap-6 md:grid-cols-3">
            {home.services.cards.map((card) => (
              <Card key={card.title}>
                <p className="text-xs uppercase tracking-[0.3em] text-ocean">
                  {card.icon}
                </p>
                <h3 className="mt-4 text-xl font-display">{card.title}</h3>
                <p className="mt-2 text-sm text-slate">{card.body}</p>
              </Card>
            ))}
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} {...project} />
            ))}
          </div>
        </Section>
      </Container>

      <div className="bg-white/70">
        <Container>
          <Section
            id="why"
            eyebrow="Regional thesis"
            title={home.why.title}
            description={home.why.description}
          >
            <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-6">
                <div className="grid gap-4">
                  {home.why.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-ink/10 bg-white px-6 py-4"
                    >
                      <p className="text-2xl font-display text-ink">
                        {stat.value}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <Button variant="secondary">Request Full Thesis</Button>
              </div>
              <div className="overflow-hidden rounded-3xl bg-sand">
                {/* Recommended final image size: 1200x900 */}
                <Image
                  src={home.why.image}
                  alt="Lombok coastline"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Section>
        </Container>
      </div>

      <Container>
        <Section
          id="process"
          eyebrow="Methodology"
          title={home.process.title}
        >
          <Stepper steps={home.process.steps} />
        </Section>
      </Container>

      <div className="bg-sand/40">
        <Container>
          <Section
            id="ownership"
            eyebrow="Investor experience"
            title={home.ownership.title}
            description={home.ownership.description}
          >
            <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                {home.ownership.points.map((point) => (
                  <div key={point.title} className="space-y-2">
                    <h4 className="text-xl font-display text-ink">
                      {point.title}
                    </h4>
                    <p className="text-sm text-slate">{point.body}</p>
                  </div>
                ))}
                <div className="flex flex-wrap gap-4">
                  <Button>{site.primaryCta.label}</Button>
                  <Button variant="secondary">Review Docs</Button>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl bg-white">
                {/* Recommended final image size: 900x1100 */}
                <Image
                  src={home.ownership.image}
                  alt="Ownership overview"
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Section>
        </Container>
      </div>

      <Container>
        <Section
          eyebrow="Visual portfolio"
          title="A curated coastal pipeline"
          description="Sample hospitality experiences that guide our underwriting assumptions and guest demand modeling."
        >
          <MediaGrid
            images={[
              { src: "/images/projects/xerana/gallery-1.jpg", alt: "Gallery 1" },
              { src: "/images/projects/xerana/gallery-2.jpg", alt: "Gallery 2" },
              { src: "/images/projects/xerana/gallery-3.jpg", alt: "Gallery 3" }
            ]}
          />
        </Section>
      </Container>

      <div className="bg-white/70">
        <Container>
          <Section
            eyebrow="Investor sentiment"
            title={home.testimonials.title}
          >
            <div className="grid gap-6 md:grid-cols-3">
              {home.testimonials.quotes.map((quote) => (
                <Testimonial key={quote.name} {...quote} />
              ))}
            </div>
          </Section>
        </Container>
      </div>

      <Container>
        <Section id="faqs" eyebrow="Clarity" title={home.faqs.title}>
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <FAQ items={home.faqs.items} />
            <div className="rounded-3xl border border-ink/10 bg-white p-8">
              <h3 className="text-2xl font-display">Direct access</h3>
              <p className="mt-3 text-sm text-slate">
                Ask for the current data room, investment memo, and live underwriting models.
              </p>
              <div className="mt-6 space-y-3">
                <Button>{site.primaryCta.label}</Button>
                <Button variant="secondary">Request Data Room</Button>
              </div>
            </div>
          </div>
        </Section>
      </Container>

      <Container>
        <Section id="contact">
          <CTASection
            title={home.finalCta.title}
            body={home.finalCta.body}
            cta={home.finalCta.cta}
          />
        </Section>
      </Container>
    </div>
  );
}
