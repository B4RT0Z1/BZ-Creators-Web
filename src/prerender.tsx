import { renderToStaticMarkup } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes, StaticRouter } from "react-router-dom";
import Index from "./pages/Index";
import PortfolioSection from "./pages/PortfolioSection";
import PortfolioCase from "./pages/PortfolioCase";
import { portfolioPaths, cases } from "../shared/portfolio.js";

const sections = {
  projects: ["Proyectos", "Probá las demos de BZ Management, GymFlow y Plataforma BZ con datos de ejemplo."],
  capabilities: ["Capacidades", "Desarrollo de aplicaciones web a medida, agentes de IA, automatización e integración de sistemas mediante APIs."],
  process: ["El proceso", "Conocé cómo definimos el alcance, prototipamos, construimos y probamos tu producto con tu equipo."],
  contact: ["Agendar una llamada", "Consultá por una demo o pedí una cotización para tu proyecto. Coordinamos la primera llamada por WhatsApp."],
};

export function renderPages() {
  const paths = ["/", ...Object.values(portfolioPaths), ...cases.map(project => `/proyectos/${project.slug}`)];
  return Object.fromEntries(paths.map(path => {
    const section = (Object.keys(sections) as (keyof typeof sections)[]).find(key => portfolioPaths[key] === path);
    const project = cases.find(item => path === `/proyectos/${item.slug}`);
    const title = project ? `${project.name} · Caso de producto | BZ Creators` :
      section ? `${sections[section][0]} | BZ Creators` : "BZ Creators | Laboratorio de producto tecnológico";
    const summary = project ? project.summary : section ? sections[section][1] :
      "Desarrollamos software de gestión, aplicaciones web y automatizaciones con IA. Explorá los casos y probá las demos de BZ Creators.";
    const markup = renderToStaticMarkup(
      <QueryClientProvider client={new QueryClient()}>
        <StaticRouter location={path}>
          <Routes>
            <Route path="/" element={<Index />} />
            {section && <Route path={path} element={<PortfolioSection section={section} />} />}
            <Route path="/proyectos/:slug" element={<PortfolioCase />} />
          </Routes>
        </StaticRouter>
      </QueryClientProvider>
    );
    return [path, { path, markup, title, summary, image: project?.image }];
  }));
}
