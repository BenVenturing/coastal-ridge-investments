import { Button } from "./Button";
import { Card } from "./Card";

interface CTASectionProps {
  title: string;
  body: string;
  cta: string;
}

export function CTASection({ title, body, cta }: CTASectionProps) {
  return (
    <Card className="relative overflow-hidden bg-ink text-mist">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(143,201,192,0.3),_transparent_70%)]" />
      <div className="relative grid gap-6 md:grid-cols-[1.6fr_auto] md:items-center">
        <div className="space-y-4">
          <h3 className="text-3xl md:text-4xl font-display text-mist">
            {title}
          </h3>
          <p className="text-lg text-mist/80">{body}</p>
        </div>
        <div>
          <Button variant="ghost" className="bg-mist text-ink">
            {cta}
          </Button>
        </div>
      </div>
    </Card>
  );
}
