import { ArrowRight, ArrowUpRight, Blocks, BrainCircuit, Code2, GitBranch, Github } from "lucide-react";
import PortfolioProjects from "@/components/PortfolioProjects";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import { useQuery } from "@tanstack/react-query";
import { assetUrl, openSourceApi } from "@/lib/api";
import { openSourceUrl, OPEN_SOURCE_GITHUB_URL } from "@/lib/constants";

const capabilities = [
  { icon: Code2, number: "01", title: "Ingeniería de producto", text: "Aplicaciones web, plataformas y herramientas internas. De la primera decisión de arquitectura a una experiencia lista para usar.", tags: "SOFTWARE A MEDIDA / MVP / PLATAFORMAS" },
  { icon: BrainCircuit, number: "02", title: "Inteligencia aplicada", text: "Agentes, automatizaciones e integración de modelos. Partimos de un problema concreto para encontrar dónde la IA aporta valor.", tags: "AGENTES / AUTOMATIZACIÓN / IA" },
  { icon: Blocks, number: "03", title: "Sistemas conectados", text: "APIs, datos e infraestructura que trabajan juntos. Conectamos lo que ya existe y construimos lo que falta.", tags: "INTEGRACIONES / DATOS / INFRAESTRUCTURA" },
];

export function OpenSourcePreview() {
  const { data: projects = [], isPending, isError, refetch, isFetching } = useQuery({ queryKey: ["open-source", "public"], queryFn: openSourceApi.listPublic, retry: 1, staleTime: 60_000 });
  const selected = [...projects].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, 3);
  return <section className="lab-section open-source-section" id="codigo-abierto"><div className="lab-shell">
    <div className="section-heading"><div><p className="lab-eyebrow">Código abierto</p><h2>Herramientas del laboratorio</h2></div><div className="section-aside"><p>Proyectos y herramientas que podés explorar, usar o extender.</p><div className="flex flex-wrap gap-x-6"><a className="lab-text-link" href={openSourceUrl}>Explorar OpenSource <ArrowUpRight size={16} /></a><a className="lab-text-link" href={OPEN_SOURCE_GITHUB_URL} target="_blank" rel="noopener noreferrer"><Github size={16} /> Nuestro GitHub <ArrowUpRight size={16} /></a></div></div></div>
    {isPending ? <p className="repo-empty" role="status">Cargando proyectos del laboratorio…</p> : isError ? <div className="repo-empty" role="status"><Github size={25} /><p>No pudimos cargar los proyectos en este momento.</p><button className="lab-text-link" disabled={isFetching} onClick={() => refetch()}>{isFetching ? "Cargando…" : "Volver a intentar"} <ArrowRight size={16} /></button></div> : selected.length ? <div className="repo-grid">{selected.map(project => <article className="repo-card" key={project.id}>
      <div className="repo-card-top"><Github size={22} /><span className="lab-eyebrow">CÓDIGO ABIERTO</span></div>
      {project.image_url && <img className="repo-image" src={assetUrl(project.image_url)} alt={project.name} loading="lazy" width="480" height="240" />}
      <h3>{project.name}</h3><p>{project.summary}</p><div className="project-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><a href={project.github_url} target="_blank" rel="noopener noreferrer" className="lab-text-link">Ver código <ArrowUpRight size={16} /></a>
    </article>)}</div> : <div className="repo-empty"><GitBranch size={28} /><div><h3>El próximo experimento empieza acá.</h3><p>Estamos preparando los primeros proyectos para compartir. Seguí las publicaciones del laboratorio en nuestro portal.</p></div><a className="lab-button" href={openSourceUrl}>Conocer el portal <ArrowUpRight size={16} /></a></div>}
  </div></section>;
}

export function CapabilitiesSection({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const ItemTitle = standalone ? "h2" : "h3";
  return <section id="servicios" className="lab-section capabilities-section" aria-labelledby="portfolio-capabilities"><div className="lab-shell">
    <div className="section-heading"><div><p className="lab-eyebrow">Capacidades</p><Title id="portfolio-capabilities">Qué podemos construir.</Title></div><p className="section-aside">Elegimos las herramientas según el problema. El objetivo siempre es construir algo útil.</p></div>
    <div className="capabilities-grid">{capabilities.map(item => <article key={item.number}><div className="capability-top"><item.icon size={25} strokeWidth={1.5} /><span>{item.number}</span></div><ItemTitle>{item.title}</ItemTitle><p>{item.text}</p><span className="capability-tags">{item.tags}</span></article>)}</div>
  </div></section>;
}

export function ProcessSection({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const ItemTitle = standalone ? "h2" : "h3";
  return <section id="proceso" className="lab-section lab-shell" aria-labelledby="portfolio-process">
      <div className="section-heading"><div><p className="lab-eyebrow">Método</p><Title id="portfolio-process">Del problema al producto.</Title></div><p className="section-aside">Trabajamos en ciclos cortos, con entregables visibles y decisiones compartidas.</p></div>
      <ol className="process-pipeline">{[
        ["01", "Explorar", "Entendemos el problema, el contexto y qué vale la pena resolver.", "Alcance + hipótesis"],
        ["02", "Prototipar", "Convertimos las ideas en una experiencia que se puede recorrer y discutir.", "Prototipo + feedback"],
        ["03", "Construir", "Desarrollamos, conectamos y probamos el sistema por partes.", "Software + pruebas"],
        ["04", "Evolucionar", "Acompañamos la puesta en marcha y las siguientes decisiones de producto.", "Entrega + aprendizaje"],
      ].map(([number, title, text, output]) => <li key={number}><span className="process-number">{number}</span><ItemTitle>{title}</ItemTitle><p>{text}</p><span className="process-output">↳ {output}</span></li>)}</ol>
    </section>;
}

export default function LabSections() {
  return <>
    <PortfolioProjects />
    <CapabilitiesSection />
    <ProcessSection />
    {!import.meta.env.SSR && <OpenSourcePreview />}
    <div className="lab-shell"><FAQSection path="/" /></div>
    <CTASection />
  </>;
}
