import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, ChevronDown, Code2, Github, Search } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PublicationHero from "@/components/PublicationHero";
import { assetUrl, openSourceApi, type OpenSourceProject } from "@/lib/api";
import { OPEN_SOURCE_GITHUB_ACCOUNT, OPEN_SOURCE_GITHUB_URL } from "@/lib/constants";

const updateFormat = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short", year: "numeric" });

function RepositoryCard({ project, highlighted }: { project: OpenSourceProject; highlighted: boolean }) {
  return <article className={highlighted ? "catalog-entry catalog-entry-highlighted" : "catalog-entry"}>
    {project.image_url && <div className="catalog-image">
      <img src={assetUrl(project.image_url)} alt={project.name} loading="lazy" decoding="async" width="640" height="320" />
    </div>}
    <div className="catalog-entry-content">
      <div className="catalog-entry-meta">
        <Code2 size={18} aria-hidden="true" />
        {project.featured && <span>Destacado</span>}
        <time dateTime={project.updated_at}>Actualizado el {updateFormat.format(new Date(project.updated_at))}</time>
      </div>
      <h2>{project.name}</h2>
      <p className="catalog-entry-summary">{project.summary}</p>
      {project.technologies.length > 0 && <div className="project-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>}
      <div className="catalog-entry-description prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: project.description }} />
      <div className="catalog-entry-actions">
        <a className="portfolio-button" href={project.github_url} target="_blank" rel="noopener noreferrer"><Github size={16} /> Ver código <ArrowUpRight size={15} /></a>
        {project.website_url && <a className="portfolio-secondary" href={project.website_url} target="_blank" rel="noopener noreferrer">Ver proyecto <ArrowUpRight size={16} /></a>}
      </div>
    </div>
  </article>;
}

export default function OpenSource() {
  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("");
  const { data: projects = [], isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["open-source", "public"], queryFn: openSourceApi.listPublic, retry: 1, staleTime: 60_000,
  });

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "OpenSource | BZ Creators";
    return () => { document.title = previousTitle; };
  }, []);

  const technologies = [...new Set(projects.flatMap(project => project.technologies))].sort();
  const normalizedSearch = search.trim().toLocaleLowerCase("es");
  const hasFilters = Boolean(normalizedSearch || technology);
  const ordered = projects.filter(project =>
    (!technology || project.technologies.includes(technology)) &&
    [project.name, project.summary, ...project.technologies].join(" ").toLocaleLowerCase("es").includes(normalizedSearch),
  ).sort((a, b) => Number(b.featured) - Number(a.featured) || a.sort_order - b.sort_order);

  const clearFilters = () => { setSearch(""); setTechnology(""); };

  return <div className="lab-page portfolio-page portfolio-route">
    <Navbar />
    <main id="main-content" className="portfolio-route-main publication-page">
      <PublicationHero label={<><Github size={16} /> Código abierto de BZ Creators</>}
        title={<>Open<em>Source</em></>}
        description="Explorá las aplicaciones, herramientas y experimentos que el laboratorio comparte para que puedas usarlos y construir a partir de ellos."
        action={<a className="portfolio-button" href={OPEN_SOURCE_GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <Github size={17} /> @{OPEN_SOURCE_GITHUB_ACCOUNT} <ArrowUpRight size={16} />
        </a>} />
      <section className="lab-shell publication-content" aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="publication-section-title">Catálogo de proyectos</h2>
        <div className="catalog-controls" role="search" aria-label="Buscar en el catálogo">
          <label className="catalog-field">
            <span>Buscar proyectos</span>
            <span className="catalog-field-input"><Search size={17} aria-hidden="true" /><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Nombre o tecnología" /></span>
          </label>
          <label className="catalog-field">
            <span>Filtrar por tecnología</span>
            <span className="catalog-field-input"><select value={technology} onChange={event => setTechnology(event.target.value)}>
              <option value="">Todas las tecnologías</option>
              {technologies.map(item => <option key={item}>{item}</option>)}
            </select><ChevronDown size={16} aria-hidden="true" /></span>
          </label>
        </div>
        {isPending ? <p className="publication-state" role="status">Cargando proyectos…</p> :
          isError ? <div className="publication-state" role="status"><p>No pudimos cargar los proyectos en este momento.</p>
            <button type="button" className="portfolio-secondary" disabled={isFetching} onClick={() => refetch()}>{isFetching ? "Cargando…" : "Volver a intentar"}</button>
          </div> : projects.length === 0 ? <div className="publication-state catalog-empty">
            <Code2 size={28} aria-hidden="true" />
            <div><h3>Estamos preparando los primeros lanzamientos.</h3><p>Acá van a aparecer las herramientas abiertas del laboratorio cuando se publiquen.</p></div>
          </div> : <>
            <p className="catalog-result" role="status">{ordered.length} {ordered.length === 1
              ? (hasFilters ? "proyecto encontrado" : "proyecto publicado")
              : (hasFilters ? "proyectos encontrados" : "proyectos publicados")}</p>
            {ordered.length === 0 ? <div className="publication-state">
              <p>No encontramos proyectos con esos filtros.</p>
              <button type="button" className="portfolio-secondary" onClick={clearFilters}>Limpiar filtros</button>
            </div> : <div className="catalog-entries">{ordered.map((project, index) =>
              <RepositoryCard key={project.id} project={project} highlighted={!hasFilters && index === 0 && project.featured} />,
            )}</div>}
          </>}
      </section>
    </main>
    <Footer />
  </div>;
}
