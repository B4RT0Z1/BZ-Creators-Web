import type { ReactNode } from "react";

type PublicationHeroProps = {
  label: ReactNode;
  title: ReactNode;
  description: string;
  action?: ReactNode;
};

export default function PublicationHero({ label, title, description, action }: PublicationHeroProps) {
  return <header className="publication-hero">
    <div className="lab-shell publication-hero-grid">
      <div>
        <p className="portfolio-kicker">{label}</p>
        <h1>{title}</h1>
      </div>
      <div className="publication-hero-aside">
        <p>{description}</p>
        {action}
      </div>
    </div>
  </header>;
}
