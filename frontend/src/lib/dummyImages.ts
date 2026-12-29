export function svgPlaceholder(
  label: string,
  options?: {
    width?: number;
    height?: number;
    bg?: string;
    fg?: string;
    accent?: string;
  }
): string {
  const w = options?.width ?? 800;
  const h = options?.height ?? 500;
  const bg = options?.bg ?? "#010536";
  const fg = options?.fg ?? "#ffffff";
  const accent = options?.accent ?? "#26abe2";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#0e1846"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <circle cx="${Math.round(w * 0.14)}" cy="${Math.round(h * 0.5)}" r="${Math.round(Math.min(w, h) * 0.08)}" fill="${accent}" fill-opacity="0.25"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="system-ui,-apple-system,sans-serif" font-size="${Math.max(18, Math.round(Math.min(w, h) * 0.075))}" font-weight="700">${escapeXml(label)}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const DUMMY_URLS = {
  banner: [
    "https://placehold.co/1200x720/010536/26abe2?text=Magnus+Lab+Banner+1",
    "https://placehold.co/1200x720/0e1846/ffffff?text=Chip-Level+Training",
    "https://placehold.co/1200x720/010536/7dd3fc?text=Mobile+Diagnostics",
  ],
  infra: Array.from({ length: 8 }, (_, i) => ({
    title: `Lab Space ${i + 1}`,
    src: `https://placehold.co/1280x800/0e1846/26abe2?text=Infra+${i + 1}`,
    fallback: svgPlaceholder(`Infra ${i + 1}`, { width: 1280, height: 800 }),
  })),
  certs: [
    svgPlaceholder("TSSC", { width: 320, height: 140 }),
    svgPlaceholder("ESSCI", { width: 320, height: 140 }),
    svgPlaceholder("NCVET", { width: 320, height: 140 }),
    svgPlaceholder("MAGNUS", { width: 320, height: 140 }),
  ],
  heroChar: svgPlaceholder("Instructor", { width: 420, height: 520 }),
} as const;