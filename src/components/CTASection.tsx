import { useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function CTASection({ standalone = false }: { standalone?: boolean }) {
  const [hasOpened, setHasOpened] = useState(false);
  const Title = standalone ? "h1" : "h2";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const brief = String(form.get("brief") || "").trim();
    const message = ["Hola, quiero coordinar una llamada con BZ Creators.", `Soy ${name}.`, email && `Mi email es ${email}.`, brief && `Quiero conversar sobre: ${brief}`].filter(Boolean).join("\n");
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setHasOpened(true);
  };

  return <section id="contacto" className="portfolio-contact" aria-labelledby="portfolio-contact-title">
    <div className="lab-shell portfolio-contact-grid">
      <div>
        <p className="portfolio-kicker"><CalendarDays size={16} /> Primera conversación</p>
        <Title id="portfolio-contact-title">Agendemos<br />una llamada.</Title>
        <p>Contanos qué querés resolver. Coordinamos horario por WhatsApp y usamos la primera charla para entender el proyecto.</p>
      </div>
      <form className="portfolio-form" onSubmit={handleSubmit}>
        <fieldset disabled={import.meta.env.SSR} className="grid min-w-0 gap-3.5">
        <label>Nombre<input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
        <label>Email <span>(opcional)</span><input name="email" type="email" autoComplete="email" maxLength={254} /></label>
        <label>¿Qué querés construir? <span>(opcional)</span><textarea name="brief" rows={3} maxLength={600} /></label>
        <button type="submit" className="portfolio-button">Coordinar por WhatsApp <ArrowUpRight size={17} /></button>
        </fieldset>
        <p className="portfolio-form-note" role="status">{hasOpened ? "Revisá el mensaje en WhatsApp y envialo para coordinar." : "Abrimos WhatsApp con el mensaje preparado para que lo revises y lo envíes."}</p>
        {import.meta.env.SSR && <noscript><a className="portfolio-secondary" href={getWhatsAppUrl("Hola, quiero coordinar una llamada con BZ Creators.")}>Continuar directamente en WhatsApp <ArrowUpRight size={17} /></a></noscript>}
      </form>
    </div>
  </section>;
}
