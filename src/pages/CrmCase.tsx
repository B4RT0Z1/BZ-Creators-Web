import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CrmDemoFrame from "@/components/CrmDemoFrame";
import { crmCase } from "../../shared/crm-portfolio.js";

export default function CrmCase() {
  const { name, title, category, image, problem, built, result, evidence } = crmCase;
  return <div className="lab-page">
    <Navbar />
    <main className="lab-shell crm-case" id="main-content">
      <a className="lab-text-link" href="/#productos"><ArrowLeft size={17} /> Todos los proyectos</a>
      <header className="crm-case-header">
        <p className="lab-eyebrow">{category}</p>
        <h1>{name}</h1>
        <p>{title}</p>
        <a className="lab-button primary" href="#demo">Probar demo <ArrowRight size={17} /></a>
      </header>
      <figure className="crm-case-image">
        <img src={image.src} alt={image.alt} width={1200} height={760} />
        <figcaption>{image.caption}</figcaption>
      </figure>
      <div className="crm-case-facts">
        <section><h2>El problema</h2><p>{problem}</p></section>
        <section><h2>Qué construimos</h2><p>{built}</p></section>
        <section><h2>Resultado verificable</h2><p>{result}</p></section>
      </div>
      <section id="demo" className="crm-case-demo" aria-labelledby="crm-case-demo-title">
        <div>
          <h2 id="crm-case-demo-title">Probá el flujo de atención.</h2>
          <p>Elegí una marca, tomá el chat y registrá una respuesta de prueba.</p>
          <a className="lab-text-link" href={evidence.href} target="_blank" rel="noopener noreferrer">{evidence.label} <ArrowUpRight size={16} /></a>
        </div>
        <CrmDemoFrame />
      </section>
      <div className="crm-case-contact"><h2>¿Tenés un proyecto similar?</h2><a className="lab-button primary" href="/#contacto">Agendar una llamada <ArrowUpRight size={17} /></a></div>
    </main>
    <Footer />
  </div>;
}
