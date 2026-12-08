import { ArrowUpRight } from "lucide-react";
import { cases } from "../../shared/portfolio.js";

export default function PortfolioProjects({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const ProjectTitle = standalone ? "h2" : "h3";
  return <section id="productos" className="lab-shell portfolio-section" aria-labelledby="portfolio-projects">
    <header className="portfolio-section-heading">
      <div><p className="portfolio-kicker">Portafolio</p><Title id="portfolio-projects">Proyectos en detalle.</Title></div>
      <p>El problema que nos trajo hasta ahí, lo que construimos y lo que podés comprobar.</p>
    </header>
    <div className="portfolio-projects">
      {cases.map(project => <article className="portfolio-project" data-project={project.slug} key={project.slug}>
        <a className="portfolio-project-image" href={`/proyectos/${project.slug}`} aria-label={`Ver caso de ${project.name}`}>
          <img src={project.image.src} alt="" width="1200" height="760" loading="lazy" />
        </a>
        <div className="portfolio-project-info">
          <p className="portfolio-kicker">{project.category}</p>
          <ProjectTitle>{project.name}</ProjectTitle>
          <p>{project.summary}</p>
          <a className="portfolio-secondary" href={`/proyectos/${project.slug}`}>Explorar caso <span className="sr-only">de {project.name}</span><ArrowUpRight size={16} /></a>
        </div>
      </article>)}
    </div>
  </section>;
}
