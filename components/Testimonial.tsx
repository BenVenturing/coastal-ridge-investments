import { Card } from "./Card";

interface TestimonialProps {
  name: string;
  role: string;
  quote: string;
}

export function Testimonial({ name, role, quote }: TestimonialProps) {
  return (
    <Card className="h-full">
      <p className="text-lg text-ink">“{quote}”</p>
      <div className="mt-6">
        <p className="text-sm font-semibold text-ink">{name}</p>
        <p className="text-xs uppercase tracking-[0.2em] text-slate">
          {role}
        </p>
      </div>
    </Card>
  );
}
