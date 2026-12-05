import { escapeHtml } from "./article-page.js";

export function renderPortfolioPage(template, project, base) {
  const url = new URL(`/proyectos/${project.slug}`, base).href;
  const image = new URL(project.image.src, base).href;
  const title = `${project.name} · Caso de producto | BZ Creators`;
  const meta = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escapeHtml(content)}">`;
  const tags = [
    meta("name", "description", project.summary),
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    meta("property", "og:type", "article"),
    meta("property", "og:title", title),
    meta("property", "og:description", project.summary),
    meta("property", "og:url", url),
    meta("property", "og:image", image),
    meta("property", "og:image:alt", project.image.alt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", project.summary),
    meta("name", "twitter:image", image),
  ];

  return template
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta\b[^>]*(?:name=["'](?:description|twitter:[^"']+)["']|property=["']og:[^"']+["'])[^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace("</head>", () => `${tags.join("\n")}\n</head>`);
}
