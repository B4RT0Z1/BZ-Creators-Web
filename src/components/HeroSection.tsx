import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DemoFrame } from "@/components/ProductDemo";
import { portfolioPaths } from "../../shared/portfolio.js";

export default function HeroSection() {
  return <section id="inicio" className="portfolio-hero">
    <div className="lab-shell portfolio-hero-grid">
      <div className="portfolio-intro">
        <p className="portfolio-kicker"><span className="signal-dot" /> Laboratorio de producto tecnológico</p>
        <h1>Software para <em>operar mejor.</em></h1>
        <p>Construimos plataformas de gestión, tiendas online y herramientas con IA. Acá podés probar cómo resolvemos problemas de operación reales.</p>
        <div className="portfolio-actions">
          <a className="portfolio-button" href={portfolioPaths.projects}>Ver proyectos <ArrowRight size={17} /></a>
          <a className="portfolio-secondary" href={portfolioPaths.contact}>Agendar una llamada <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <DemoFrame initialSlug="bz-management" showcase />
    </div>
  </section>;
}
