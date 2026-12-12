import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HeroSection from "@/components/HeroSection";
import FAQSection from "@/components/FAQSection";
import { commercialFaq } from "@/lib/commercialFaq";
import OpenSource from "@/pages/OpenSource";
import { openSourceApi, type OpenSourceProject } from "@/lib/api";

const project = (id: string, name: string, technologies: string[]): OpenSourceProject => ({ id, name, technologies, slug: id, summary: `Herramienta ${name}`, description: "<p>Descripción publicada.</p>", github_url: `https://github.com/example/${id}`, website_url: null, image_url: null, featured: false, published: true, sort_order: 0, created_at: "2026-09-01T00:00:00Z", updated_at: "2026-09-08T00:00:00Z" });
const renderCatalog = () => render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><OpenSource /></QueryClientProvider>);
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("laboratorio", () => {
  it("permite recorrer preguntas con el teclado y abrir el enlace a la demo", () => {
    render(<FAQSection path="/" />);
    const items = commercialFaq["/"].items;
    const buttons = items.map(({ q }) => screen.getByRole("button", { name: q }));
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[2]).toHaveAttribute("aria-expanded", "false");
    buttons[1].focus();
    fireEvent.keyDown(buttons[1], { key: "ArrowDown" });
    expect(buttons[2]).toHaveFocus();
    fireEvent.click(buttons[2]);
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
    const region = screen.getByRole("region", { name: items[2].q });
    expect(region.id).toBe(buttons[2].getAttribute("aria-controls"));
    expect(region).toHaveTextContent(items[2].a);
    expect(screen.getByRole("link", { name: "Probar BZ Management" })).toHaveAttribute("href", "/proyectos/bz-management#demo");
  });
  it("verifica accesos de ejemplo y publica un borrador en la demo", () => {
    render(<HeroSection />);
    expect(screen.getByText("Datos de ejemplo")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "GymFlow" }));
    fireEvent.click(screen.getByRole("button", { name: "Verificar acceso" }));
    expect(screen.getByRole("status")).toHaveTextContent("Acceso habilitado");
    fireEvent.click(screen.getByRole("button", { name: /Mateo/ }));
    expect(screen.getByRole("status")).toHaveTextContent("La verificación aparecerá acá");
    fireEvent.click(screen.getByRole("button", { name: "Verificar acceso" }));
    expect(screen.getByRole("status")).toHaveTextContent("Requiere renovación");
    fireEvent.click(screen.getByRole("button", { name: "Plataforma BZ" }));
    fireEvent.click(screen.getByRole("button", { name: "Publicar en la demo" }));
    expect(screen.getByRole("status")).toHaveTextContent("Visible en la bitácora de la demo");
  });
  it("combina búsqueda y tecnología, y permite recuperar resultados", async () => {
    vi.spyOn(openSourceApi, "listPublic").mockResolvedValue([project("alpha", "Alpha", ["React"]), project("beta", "Beta", ["Python"])]);
    renderCatalog();
    expect(await screen.findByRole("heading", { name: "Alpha" })).toBeVisible();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "  ALPHA  " } });
    expect(screen.queryByRole("heading", { name: "Beta" })).not.toBeInTheDocument();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "Python" } });
    expect(screen.getByText("No encontramos proyectos con esos filtros.")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Limpiar filtros" }));
    expect(screen.getByRole("heading", { name: "Alpha" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Beta" })).toBeVisible();
    expect(screen.getAllByRole("link", { name: "Ver código" })[0]).toHaveAttribute("href", "https://github.com/example/alpha");
  });

  it("mantiene separadas las conversaciones de ejemplo al cambiar de marca", () => {
    render(<HeroSection />);
    fireEvent.click(screen.getByRole("button", { name: "BZ Management" }));
    fireEvent.click(screen.getByRole("button", { name: "Tomar conversación" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Respuesta de prueba" }), { target: { value: "Tenemos turno el jueves." } });
    fireEvent.click(screen.getByRole("button", { name: "Registrar respuesta" }));
    expect(screen.getByRole("status")).toHaveTextContent("Atención manual");
    expect(screen.getByText("Tenemos turno el jueves.")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Patio Estudio" }));
    expect(screen.getByRole("status")).toHaveTextContent("Atención automática");
    expect(screen.queryByText("Tenemos turno el jueves.")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Taller Norte" }));
    expect(screen.getByText("Tenemos turno el jueves.")).toBeVisible();
    expect(screen.getByRole("link", { name: "Ver caso de BZ Management" })).toHaveAttribute("href", "/proyectos/bz-management");
  });
  it("muestra el estado vacío sin inventar proyectos", async () => {
    vi.spyOn(openSourceApi, "listPublic").mockResolvedValue([]);
    renderCatalog();
    expect(await screen.findByRole("heading", { name: "Estamos preparando los primeros lanzamientos." })).toBeVisible();
    expect(screen.queryByRole("link", { name: "Ver código" })).not.toBeInTheDocument();
  });
});
