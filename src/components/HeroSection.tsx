import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DemoFrame } from "@/components/ProductDemo";
import { portfolioPaths } from "../../shared/portfolio.js";

export default function HeroSection() {
  return <section id="inicio" className="portfolio-hero">
    <svg className="lab-signal" viewBox="0 0 1440 330" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="signal-ink">
          <stop stopColor="#af89ff" stopOpacity="0" />
          <stop offset=".45" stopColor="#9467fa" stopOpacity=".47" />
          <stop offset="1" stopColor="#c5adff" stopOpacity=".14" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#signal-ink)" strokeWidth=".9">
        {Array.from({ length: 22 }, (_, i) => <path key={i}
          d={`M0 ${240 + i * 4} C380 ${345 - i * 5} 530 ${180 + i * 13} 740 ${106 + i * 5} S1210 ${390 - i * 12} 1440 ${58 + i * 6}`} />)}
      </g>
    </svg>
    <div className="lab-shell portfolio-hero-grid">
      <div className="portfolio-intro">
        <p className="portfolio-kicker"><span className="signal-dot" /> Laboratorio de producto tecnológico</p>
        <h1>Software para <em>operar mejor.</em></h1>
        <p>Diseñamos software a medida, tiendas online y automatizaciones con IA. Probá cómo funciona un CRM, el ingreso a un gimnasio o la publicación de una nota.</p>
        <div className="portfolio-actions">
          <a className="portfolio-button" href={portfolioPaths.projects}>Ver proyectos <ArrowRight size={17} /></a>
          <a className="portfolio-secondary" href={portfolioPaths.contact}>Agendar una llamada <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <DemoFrame initialSlug="bz-management" showcase />
    </div>
  </section>;
}
