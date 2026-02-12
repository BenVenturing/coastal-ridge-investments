import Image from "next/image";
import { Container } from "../../../components/Container";
import { Section } from "../../../components/Section";

export default function XeranaPage() {
  return (
    <div className="bg-mist">
      <Container className="pt-16 md:pt-24">
        <Section
          eyebrow="Xerana Resort Lombok"
          title="A coastal resort platform designed for long-horizon value."
          description="High-design hospitality rooted in Lombok's rising tourism corridor."
        >
          <div className="overflow-hidden rounded-3xl bg-sand shadow-lift">
            <Image
              src="/images/projects/xerana/hero.jpg"
              alt="Xerana Resort Lombok hero"
              width={1600}
              height={900}
              className="h-[420px] w-full object-cover"
              priority
            />
          </div>
        </Section>
      </Container>
    </div>
  );
}
