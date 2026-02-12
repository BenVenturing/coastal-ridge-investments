import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = ""
}: SectionProps) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="space-y-4">
        {eyebrow ? (
          <p className="text-xs uppercase tracking-[0.3em] text-ocean">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2 className="text-3xl md:text-5xl font-display leading-tight">
            {title}
          </h2>
        ) : null}
        {description ? (
          <p className="text-lg md:text-xl max-w-3xl">{description}</p>
        ) : null}
      </div>
      {children ? <div className="mt-12">{children}</div> : null}
    </section>
  );
}
