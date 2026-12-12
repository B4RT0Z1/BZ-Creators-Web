import { escapeHtml } from "./article-page.js";

export function renderPortfolioPage(template, page, base) {
  const url = new URL(page.path, base).href;
  const image = new URL(page.image?.src ?? "/bz-logo-social.png", base).href;
  const { title, summary } = page;
  const meta = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escapeHtml(content)}">`;
  const tags = [
    meta("name", "description", summary),
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    meta("property", "og:type", page.image ? "article" : "website"),
    meta("property", "og:title", title),
    meta("property", "og:description", summary),
    meta("property", "og:url", url),
    meta("property", "og:image", image),
    meta("property", "og:image:alt", page.image?.alt ?? "BZ Creators"),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", summary),
    meta("name", "twitter:image", image),
  ];

  return template
    .replace('<div id="root"></div>', () => `<div id="root">${page.markup}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta\b[^>]*(?:name=["'](?:description|twitter:[^"']+)["']|property=["']og:[^"']+["'])[^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace("</head>", () => `${tags.join("\n")}\n</head>`);
}
