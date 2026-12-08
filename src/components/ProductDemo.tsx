import { useState } from "react";
import { ArrowRight, Check, CircleAlert, FileText, ScanLine } from "lucide-react";
import CrmDemo from "@/components/CrmDemo";
import { cases } from "../../shared/portfolio.js";

const members = [
  { name: "Lucía R.", plan: "Plan mensual", active: true, initials: "LR" },
  { name: "Mateo V.", plan: "Plan mensual", active: false, initials: "MV" },
];

export function ProductDemo({ slug }: { slug: string }) {
  const [choice, setChoice] = useState(0);
  const [checked, setChecked] = useState(false);
  const [published, setPublished] = useState(false);

  if (slug === "bz-management") return <CrmDemo />;

  if (slug === "gymflow") {
    const member = members[choice];
    return <div className="demo-body">
      <div className="demo-heading"><span className="demo-icon"><ScanLine size={22} /></span><div><h3>Control de acceso</h3><p>Elegí un socio y verificá su membresía.</p></div></div>
      <div className="demo-choices" aria-label="Socios de ejemplo">
        {members.map((item, index) => <button type="button" className="demo-member" key={item.name} aria-pressed={choice === index} onClick={() => { setChoice(index); setChecked(false); }}>
          <span className="demo-avatar">{item.initials}</span><span><strong>{item.name}</strong><small>{item.plan}</small></span><span className="demo-radio" aria-hidden="true" />
        </button>)}
      </div>
      <button type="button" className="demo-action" onClick={() => setChecked(true)}>Verificar acceso <ArrowRight size={16} /></button>
      <p className="demo-result" role="status" data-tone={checked ? (member.active ? "ok" : "attention") : undefined}>
        {checked ? (member.active ? <><Check size={16} /> Acceso habilitado · membresía activa</> : <><CircleAlert size={16} /> Requiere renovación · membresía vencida</>) : "La verificación aparecerá acá."}
      </p>
    </div>;
  }

  return <div className="demo-body">
    <div className="demo-heading"><span className="demo-icon"><FileText size={22} /></span><div><h3>Bitácora editorial</h3><p>Probá cómo se publica una nota de ejemplo.</p></div></div>
    <div className="demo-message"><strong>Cómo probamos un prototipo</strong><p role="status">{published ? "Visible en la bitácora de la demo." : "Borrador editorial."}</p></div>
    <button type="button" className="demo-action" onClick={() => setPublished(!published)}>{published ? "Volver a borrador" : "Publicar en la demo"} <ArrowRight size={16} /></button>
  </div>;
}

export function DemoFrame({ initialSlug, showcase = false }: { initialSlug: string; showcase?: boolean }) {
  const [slug, setSlug] = useState(initialSlug);
  const project = cases.find(item => item.slug === slug)!;

  return <section className="demo-frame" aria-label={`Demo de ${project.name}`}>
    <div className="demo-toolbar"><span><i aria-hidden="true" /> {showcase ? "Banco de pruebas" : project.name}</span><span>Datos de ejemplo</span></div>
    {showcase && <div className="demo-switcher" aria-label="Productos disponibles">
      {cases.map(item => <button key={item.slug} type="button" aria-pressed={item.slug === slug} onClick={() => setSlug(item.slug)}>{item.name}</button>)}
    </div>}
    <ProductDemo key={slug} slug={slug} />
    {showcase && <a className="demo-case-link" href={`/proyectos/${slug}`}>Ver caso de {project.name} <ArrowRight size={15} /></a>}
  </section>;
}
