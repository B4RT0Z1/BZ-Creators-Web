import { useEffect } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { commercialFaq } from "@/lib/commercialFaq";

export default function FAQSection({ path }: { path: string }) {
  const faq = commercialFaq[path];
  useEffect(() => {
    const hash = window.location.hash;
    if (["#faq", "#demo", "#contacto"].includes(hash)) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
  }, [path]);
  if (!faq) return null;

  const items = faq.items.map(({ q, a, link }, index) => ({
    id: String(index),
    question: <><span aria-hidden="true">0{index + 1}</span><span>{q}</span></>,
    answer: <><p>{a}</p>{link && <a className="portfolio-secondary" href={link[0]}>{link[1]} <ArrowUpRight size={16} aria-hidden="true" /></a>}</>,
  }));

  return <section id="faq" className="portfolio-faq" aria-labelledby="faq-title">
    <header>
      <p className="portfolio-kicker">{faq.topic}</p>
      <h2 id="faq-title">Preguntas <span>frecuentes.</span></h2>
    </header>
    {import.meta.env.SSR ? <div className="faq-list">
      {items.map(({ id, question, answer }) => <details key={id} open={id === "0"} className="faq-item">
        <summary className="faq-trigger">{question}<ChevronDown size={16} aria-hidden="true" /></summary>
        <div className="faq-answer">{answer}</div>
      </details>)}
    </div> : <Accordion key={path} type="multiple" defaultValue={["0"]} className="faq-list">
      {items.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id} className="faq-item">
          <AccordionTrigger className="faq-trigger text-left hover:no-underline">{question}</AccordionTrigger>
          <AccordionContent forceMount className="faq-answer">{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>}
  </section>;
}
