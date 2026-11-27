const ALLOWED_IFRAME_HOSTS = [
  "www.youtube.com",
  "youtube.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
  "codepen.io",
  "codesandbox.io",
  "stackblitz.com",
  "www.loom.com",
];

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Pure server/client-safe HTML sanitizer for trusted Hashnode blog HTML.
 * Avoids jsdom/Turbopack ENOENT issues while stripping dangerous tags,
 * event handlers, javascript: URLs, and untrusted iframes, and injects
 * deterministic IDs onto h2/h3 headings for the Table of Contents.
 */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return "";

  let clean = html
    // Remove dangerous elements completely
    .replace(/<(script|style|object|embed|applet|meta|link|base)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|object|embed|applet|meta|link|base)[^>]*\/?>/gi, "")
    // Strip inline event handlers (onclick=, onerror=, etc.)
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // Neutralize javascript: and data: URIs in href/src
    .replace(/\b(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data):[\s\S]*?\2/gi, '$1="#"');

  // Filter iframes to explicit allowlist
  clean = clean.replace(/<iframe\b([^>]*)>[\s\S]*?<\/iframe>/gi, (full, attrs) => {
    const srcMatch = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(attrs);
    if (!srcMatch?.[1]) return "";
    try {
      const parsed = new URL(srcMatch[1]);
      if (
        parsed.protocol === "https:" &&
        ALLOWED_IFRAME_HOSTS.includes(parsed.hostname)
      ) {
        return full;
      }
    } catch {
      return "";
    }
    return "";
  });

  // Ensure target="_blank" links have rel="noopener noreferrer"
  clean = clean.replace(/<a\b([^>]*target\s*=\s*["']_blank["'][^>]*)>/gi, (full, attrs) => {
    if (/\brel\s*=/i.test(attrs)) return full;
    return `<a${attrs} rel="noopener noreferrer">`;
  });

  // Inject deterministic IDs onto h2/h3 headings so ToC scroll-spy matches immediately
  const seen = new Map<string, number>();
  clean = clean.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_match, level, attrs, inner) => {
    const rawText = inner.replace(/<[^>]*>/g, "").trim();
    const base = slugifyHeading(rawText);
    if (!base) return `<h${level}${attrs}>${inner}</h${level}>`;

    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;

    // Strip any existing id attribute so ToC links always match
    const attrsWithoutId = attrs.replace(/\s+id\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return `<h${level}${attrsWithoutId} id="${id}" class="scroll-mt-28">${inner}</h${level}>`;
  });

  return clean;
}
