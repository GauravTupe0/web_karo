import { ReactNode } from "react";

interface PageHeroProps {
  badge?: string;
  title: ReactNode;
  description?: string;
}

export function PageHero({ badge, title, description }: PageHeroProps) {
  return (
    <section className="page-hero">
      {badge && (
        <div className="page-badge">{badge}</div>
      )}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </section>
  );
}
