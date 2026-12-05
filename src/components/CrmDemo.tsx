import { useState, type FormEvent } from "react";
import { ArrowRight, Headphones } from "lucide-react";

const brands = {
  norte: { name: "Taller Norte", contact: "Contacto A", request: "¿Tienen turnos esta semana?", reply: "¿Me pasás un día que te quede cómodo? Así revisamos los turnos." },
  patio: { name: "Patio Estudio", contact: "Contacto B", request: "¿Cómo puedo pedir un presupuesto?", reply: "Contame qué necesitás y te preparamos un presupuesto." },
};
const brandIds = ["norte", "patio"] as const;
type BrandId = typeof brandIds[number];
type Conversation = { taken: boolean; draft: string; replies: string[] };

const newThread = (): Conversation => ({ taken: false, draft: "", replies: [] });

export default function CrmDemo() {
  const [brandId, setBrandId] = useState<BrandId>("norte");
  const [threads, setThreads] = useState<Record<BrandId, Conversation>>(() => ({ norte: newThread(), patio: newThread() }));
  const brand = brands[brandId];
  const thread = threads[brandId];

  function updateThread(update: (current: Conversation) => Conversation) {
    setThreads(current => ({ ...current, [brandId]: update(current[brandId]) }));
  }

  function registerReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateThread(current => {
      const reply = current.draft.trim();
      if (!current.taken || !reply) return current;
      return { ...current, replies: [...current.replies, reply], draft: "" };
    });
  }

  return <div className="demo-body crm-demo">
    <div className="demo-heading">
      <span className="demo-icon"><Headphones size={22} /></span>
      <div><h3>Bandeja multimarca</h3><p>Elegí una marca y tomá una conversación.</p></div>
    </div>
    <div className="crm-demo-brands" role="group" aria-label="Marcas de ejemplo">
      {brandIds.map(id => <button type="button" key={id} aria-pressed={brandId === id} onClick={() => setBrandId(id)}>{brands[id].name}</button>)}
    </div>
    <div className="demo-message crm-demo-thread">
      <div className="crm-demo-thread-heading"><strong>{brand.contact} · WhatsApp</strong><span role="status" data-taken={thread.taken}>{thread.taken ? "Atención manual" : "Atención automática"}</span></div>
      <ul aria-label={`Conversación de ${brand.name}`} aria-live="polite">
        <li>{brand.request}</li>
        {thread.replies.map((reply, index) => <li className="crm-demo-reply" key={index}><strong>Respuesta de prueba</strong>{reply}</li>)}
      </ul>
    </div>
    {thread.taken ? <form className="crm-demo-form" onSubmit={registerReply}>
      <label>Respuesta de prueba
        <textarea rows={2} maxLength={240} required value={thread.draft} onChange={event => {
          const draft = event.target.value;
          updateThread(current => ({ ...current, draft }));
        }} />
      </label>
      <button type="submit" className="demo-action" disabled={!thread.draft.trim()}>Registrar respuesta <ArrowRight size={16} /></button>
    </form> : <button type="button" className="demo-action" onClick={() => updateThread(current => ({ ...current, taken: true, draft: brand.reply }))}>Tomar conversación <ArrowRight size={16} /></button>}
    <p className="crm-demo-note">Simulación local. No se envían mensajes.</p>
  </div>;
}
