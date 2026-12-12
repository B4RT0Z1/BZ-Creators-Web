import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioProjects from "@/components/PortfolioProjects";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import { CapabilitiesSection, ProcessSection } from "@/components/LabSections";
import { portfolioPaths } from "../../shared/portfolio.js";

const sections = {
  projects: { title: "Proyectos", View: PortfolioProjects },
  capabilities: { title: "Capacidades", View: CapabilitiesSection },
  process: { title: "El proceso", View: ProcessSection },
  contact: { title: "Agendar una llamada", View: CTASection },
};

export default function PortfolioSection({ section }: { section: keyof typeof sections }) {
  const { title, View } = sections[section];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | BZ Creators`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return <div className="lab-page portfolio-page portfolio-route">
    <Navbar />
    <main id="main-content" className="portfolio-route-main">
      <View standalone />
      <div className="lab-shell"><FAQSection path={portfolioPaths[section]} /></div>
      {section !== "contact" && <div className="lab-shell portfolio-route-contact">
        <a className="portfolio-secondary" href={portfolioPaths.contact}>Agendar una llamada <ArrowUpRight size={17} /></a>
      </div>}
    </main>
    <Footer />
  </div>;
}
