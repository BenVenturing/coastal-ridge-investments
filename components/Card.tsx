import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-ink/10 bg-white p-8 shadow-soft ${className}`}
    >
      {children}
    </div>
  );
}
