import { crmCase } from "./crm-portfolio.js";

export const portfolioPaths = {
  projects: "/proyectos",
  capabilities: "/capacidades",
  process: "/proceso",
  contact: "/contacto",
};

export const cases = [
  crmCase,
  {
    slug: "gymflow",
    name: "GymFlow",
    category: "Software de gestión",
    title: "La recepción del gimnasio, en una sola pantalla.",
    summary: "Socios, membresías y accesos para la operación diaria de un gimnasio.",
    problem: "Cuando el estado de una cuota vive en una planilla y las entradas se anotan aparte, recepción tiene que cruzar datos antes de dejar pasar a cada socio.",
    built: "Una plataforma de gestión con fichas de socios, estado de membresía y registro de ingresos. La demo reproduce la decisión que toma recepción al verificar un acceso.",
    result: "GymFlow muestra públicamente sus pantallas de control de acceso, punto de venta y reservas. La demo permite probar la decisión de acceso con socios ficticios.",
    evidence: { label: "Ver pantallas de GymFlow", href: "https://gymflow.one/#producto" },
    image: { src: "/casos/gymflow.webp", alt: "Pantallas de acceso con QR, punto de venta y reservas que muestra GymFlow", caption: "Pantallas de producto en el sitio público de GymFlow" },
  },
  {
    slug: "plataforma-bz",
    name: "Plataforma BZ",
    category: "Publicación y código abierto",
    title: "Una plataforma para publicar lo que construimos.",
    summary: "Bitácora, comentarios y catálogo abierto gestionados desde un mismo panel.",
    problem: "La bitácora y los proyectos del laboratorio necesitan crecer sin que cada publicación dependa de un cambio de código.",
    built: "Un sitio público y un CMS para gestionar publicaciones, moderar comentarios y editar el catálogo de OpenSource. La demo reproduce el paso de borrador a vista pública.",
    result: "Las publicaciones se pueden abrir en la bitácora con su propia URL. El repositorio público permite revisar la implementación.",
    evidence: { label: "Abrir la bitácora", href: "/blog" },
    image: { src: "/casos/bitacora.webp", alt: "Bitácora pública de BZ Creators con su listado de artículos", caption: "Captura de la bitácora pública" },
  },
];
