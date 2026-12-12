import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Link2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import { DemoFrame } from "@/components/ProductDemo";
import NotFound from "./NotFound";
import { cases, portfolioPaths } from "../../shared/portfolio.js";

export default function PortfolioCase() {
  const { slug } = useParams();
  const project = cases.find(item => item.slug === slug);
  const [shareStatus, setShareStatus] = useState("");

  useEffect(() => {
    if (project) document.title = `${project.name} · Caso de producto | BZ Creators`;
  }, [project]);

  if (!project) return <NotFound />;
  const next = cases[(cases.indexOf(project) + 1) % cases.length];

  async function copyCase() {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setShareStatus("Enlace copiado.");
    } catch {
      setShareStatus("Copiá el enlace desde la barra de direcciones.");
    }
  }

  return <div className="lab-page portfolio-page">
    <Navbar />
    <main id="main-content">
      <header className="portfolio-hero case-header">
        <div className="lab-shell">
          <a className="portfolio-secondary" href={portfolioPaths.projects}><ArrowLeft size={17} /> Todos los proyectos</a>
          <p className="portfolio-kicker">{project.category}</p>
          <h1>{project.name}<span>.</span></h1>
          <p className="case-lead">{project.title}</p>
          <div className="portfolio-actions">
            <a className="portfolio-button" href="#demo">Probar demo <ArrowRight size={17} /></a>
            <button type="button" className="portfolio-secondary" onClick={copyCase}><Link2 size={17} /> Copiar enlace</button>
            <span className="case-share-status" role="status">{shareStatus}</span>
          </div>
        </div>
      </header>
      <div className="lab-shell case-content">
        <figure className="case-capture">
          <img src={project.image.src} alt={project.image.alt} width="1200" height="760" />
          <figcaption>{project.image.caption}</figcaption>
        </figure>
        <div className="case-facts">
          <section><h2>El problema</h2><p>{project.problem}</p></section>
          <section><h2>Qué construimos</h2><p>{project.built}</p></section>
          <section>
            <h2>Resultado verificable</h2><p>{project.result}</p>
            {project.evidence && <a className="portfolio-secondary" href={project.evidence.href} {...(project.evidence.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{project.evidence.label} <ArrowUpRight size={16} /></a>}
            {slug === "plataforma-bz" && <a className="portfolio-secondary" href="https://github.com/B4RT0Z1/BZ-Creators-Web" target="_blank" rel="noopener noreferrer">Ver repositorio <ArrowUpRight size={16} /></a>}
          </section>
        </div>
        <section id="demo" className="case-demo" aria-labelledby="case-demo-title">
          <div><p className="portfolio-kicker">Banco de pruebas</p><h2 id="case-demo-title">Probá el flujo.</h2><p>La demo usa datos de ejemplo y podés repetirla cuantas veces quieras.</p></div>
          <DemoFrame key={project.slug} initialSlug={project.slug} />
        </section>
        <FAQSection path={`/proyectos/${project.slug}`} />
        <div className="case-next">
          <div><p className="portfolio-kicker">¿Tenés un desafío parecido?</p><h2>Conversemos sobre tu proyecto.</h2></div>
          <a className="portfolio-button" href={portfolioPaths.contact}>Agendar una llamada <ArrowUpRight size={17} /></a>
        </div>
        <a className="portfolio-secondary case-next-link" href={`/proyectos/${next.slug}`}>Siguiente caso · {next.name} <ArrowRight size={17} /></a>
      </div>
    </main>
    <Footer />
  </div>;
}
