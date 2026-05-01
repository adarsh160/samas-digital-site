import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'public', 'images');
fs.mkdirSync(outDir, { recursive: true });

// Deterministic-ish color palette based on index.
const palettes = [
  { a: '#6366f1', b: '#22d3ee', c: '#10b981' },
  { a: '#8b5cf6', b: '#22c55e', c: '#38bdf8' },
  { a: '#f97316', b: '#f43f5e', c: '#60a5fa' },
  { a: '#06b6d4', b: '#a78bfa', c: '#34d399' },
  { a: '#22c55e', b: '#3b82f6', c: '#f472b6' },
  { a: '#f43f5e', b: '#6366f1', c: '#22d3ee' },
];

function svg({
  width = 1600,
  height = 1000,
  seed = 0,
  title = 'AI Studio',
  subtitle = 'Premium creative assets',
}) {
  const p = palettes[seed % palettes.length];
  const s1 = 120 + (seed % 7) * 8;
  const s2 = 90 + (seed % 5) * 10;
  const x1 = 240 + (seed % 13) * 20;
  const y1 = 170 + (seed % 11) * 16;
  const x2 = 1180 - (seed % 9) * 18;
  const y2 = 220 + (seed % 7) * 14;
  const x3 = 720 + (seed % 15) * 9;
  const y3 = 780 - (seed % 8) * 20;

  // Using turbulence gives a “photo-like” texture without external assets.
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.a}" stop-opacity="0.95"/>
      <stop offset="0.55" stop-color="${p.b}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${p.c}" stop-opacity="0.75"/>
    </linearGradient>

    <radialGradient id="glow1" cx="30%" cy="20%" r="55%">
      <stop offset="0" stop-color="${p.a}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${p.a}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="80%" cy="30%" r="55%">
      <stop offset="0" stop-color="${p.b}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow3" cx="45%" cy="90%" r="60%">
      <stop offset="0" stop-color="${p.c}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${p.c}" stop-opacity="0"/>
    </radialGradient>

    <filter id="blur50" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="30"/>
    </filter>

    <filter id="grain" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${seed}" result="noise"/>
      <feColorMatrix type="matrix"
        values="1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 0.18 0" />
    </filter>

    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="black"/>
  <rect width="${width}" height="${height}" fill="url(#bg)" opacity="0.92"/>

  <g filter="url(#blur50)" opacity="0.95">
    <circle cx="${x1}" cy="${y1}" r="${s1}" fill="url(#glow1)"/>
    <circle cx="${x2}" cy="${y2}" r="${s2}" fill="url(#glow2)"/>
    <circle cx="${x3}" cy="${y3}" r="${s1 + 30}" fill="url(#glow3)"/>
  </g>

  <!-- Subtle “bokeh streaks” -->
  <g opacity="0.4">
    <path d="M ${-80 + seed * 3} ${height * 0.78} C ${width * 0.2} ${height * 0.55}, ${width * 0.65} ${height * 0.95}, ${width + 80} ${height * 0.62}"
      stroke="${p.b}" stroke-width="18" stroke-linecap="round" filter="url(#blur50)"/>
  </g>

  <!-- Film grain -->
  <rect width="${width}" height="${height}" filter="url(#grain)" opacity="0.7"/>

  <!-- Glass overlay for agency feel -->
  <rect x="0" y="0" width="${width}" height="${height}" fill="url(#glass)"/>

  <!-- Small label (kept faint so it doesn’t look like a template) -->
  <g opacity="0.22">
    <text x="${Math.round(width * 0.06)}" y="${Math.round(height * 0.92)}"
      font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
      font-size="46" font-weight="800" fill="#ffffff">${escapeXml(title)}</text>
    <text x="${Math.round(width * 0.06)}" y="${Math.round(height * 0.98)}"
      font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
      font-size="22" font-weight="600" fill="#ffffff">${escapeXml(subtitle)}</text>
  </g>
</svg>`;
}

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const files = [
  { name: 'hero-bg.svg', w: 1800, h: 1100, title: 'Samas Digital', subtitle: 'AI content studio' },
  // Work
  { name: 'work-1.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'UGC Video Ads' },
  { name: 'work-2.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'Product Photos' },
  { name: 'work-3.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'UGC Scripts' },
  { name: 'work-4.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'Pitch Decks' },
  { name: 'work-5.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'Thumbnail Packs' },
  { name: 'work-6.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'Landing Assets' },
  { name: 'work-7.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'Content Cutdowns' },
  { name: 'work-8.svg', w: 1100, h: 1350, title: 'Work Preview', subtitle: 'Creative System' },

  // Services (used for bento)
  { name: 'service-1.svg', w: 1500, h: 1100, title: 'UGC Video Ads', subtitle: 'Conversion-focused video' },
  { name: 'service-2.svg', w: 1500, h: 1100, title: 'AI Product Photography', subtitle: 'Premium visuals' },
  { name: 'service-3.svg', w: 1500, h: 1100, title: 'Pitch Deck Design', subtitle: 'Investor-ready story' },
  { name: 'service-4.svg', w: 1500, h: 1100, title: 'Product Video Production', subtitle: 'Explainer in seconds' },
  { name: 'service-5.svg', w: 1500, h: 1100, title: 'YouTube Thumbnails', subtitle: 'CTR-first design' },
  { name: 'service-6.svg', w: 1500, h: 1100, title: 'Content Repurposing', subtitle: 'One asset → many' },

  // Case studies
  { name: 'case-1.svg', w: 1600, h: 1200, title: 'Case Study', subtitle: 'Launch Sprint' },
  { name: 'case-2.svg', w: 1600, h: 1200, title: 'Case Study', subtitle: 'UGC Content System' },

  // About
  { name: 'about-1.svg', w: 1600, h: 1200, title: 'Studio', subtitle: 'Workspace' },
  { name: 'about-2.svg', w: 1100, h: 1100, title: 'Studio', subtitle: 'Production' },
  { name: 'about-3.svg', w: 1100, h: 1100, title: 'Team', subtitle: 'Creators' },
  { name: 'about-4.svg', w: 1100, h: 1100, title: 'Team', subtitle: 'Design' },

  // Blog
  { name: 'blog-1.svg', w: 1600, h: 1200, title: 'Studio Notes', subtitle: 'Hooks that convert' },
  { name: 'blog-2.svg', w: 1600, h: 1200, title: 'Studio Notes', subtitle: 'AI product photos' },
  { name: 'blog-3.svg', w: 1600, h: 1200, title: 'Studio Notes', subtitle: 'Content systems' },

  // Section backgrounds (smaller set reused)
  { name: 'how-1.svg', w: 1800, h: 1100, title: 'How It Works', subtitle: 'Brief → performance' },
  { name: 'faq-1.svg', w: 1800, h: 1100, title: 'FAQ', subtitle: 'Quick answers' },
  { name: 'book-1.svg', w: 1800, h: 1100, title: 'Free Call', subtitle: '15-minute plan' },
  { name: 'footer-1.svg', w: 1800, h: 400, title: 'Samas Digital', subtitle: 'Premium AI content' },
];

files.forEach((f, idx) => {
  const content = svg({ width: f.w, height: f.h, seed: idx + 1, title: f.title, subtitle: f.subtitle });
  fs.writeFileSync(path.join(outDir, f.name), content, 'utf8');
});

console.log(`Generated ${files.length} SVG assets into ${outDir}`);

