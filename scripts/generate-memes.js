const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const outDir = path.join(root, "memes");
fs.mkdirSync(outDir, { recursive: true });

const logoPath = fs.existsSync(path.join(root, "logo.png"))
  ? path.join(root, "logo.png")
  : path.join(root, "logo.jpg");
const logoExt = path.extname(logoPath).slice(1) || "png";
const logoB64 = fs.readFileSync(logoPath).toString("base64");
const logoUri = `data:image/${logoExt === "jpg" ? "jpeg" : logoExt};base64,${logoB64}`;

const SIGNAL = "#00E8A0";
const DARK = "#060D0B";
const MID = "#0C1814";
const GREEN = "#122820";
const WHITE = "#E8FFF6";

function svg(w, h, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${DARK}"/>
      <stop offset="100%" stop-color="${GREEN}"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  ${body}
</svg>`;
}

const memes = [
  {
    file: "meme-aim.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="url(#bg)"/>
      <rect x="28" y="28" width="744" height="744" fill="none" stroke="${SIGNAL}" stroke-width="4" rx="16"/>
      <circle cx="400" cy="280" r="90" fill="none" stroke="${SIGNAL}" stroke-width="3" opacity="0.4"/>
      <circle cx="400" cy="280" r="40" fill="none" stroke="${SIGNAL}" stroke-width="3"/>
      <circle cx="400" cy="280" r="8" fill="${SIGNAL}"/>
      <image href="${logoUri}" x="340" y="220" width="120" height="120" opacity="0.9"/>
      <text x="400" y="480" text-anchor="middle" fill="${SIGNAL}" font-family="Arial Black, Impact, sans-serif" font-size="56" font-weight="900">SCAN → SIGNAL</text>
      <text x="400" y="555" text-anchor="middle" fill="${WHITE}" font-family="Arial Black, Impact, sans-serif" font-size="56" font-weight="900">→ EXECUTE</text>
      <text x="400" y="640" text-anchor="middle" fill="${SIGNAL}" font-family="Courier New, monospace" font-size="22" letter-spacing="4">ROBINHOOD TRADING AGENT</text>
    `
      ),
  },
  {
    file: "meme-crosschain.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="${DARK}"/>
      <circle cx="400" cy="300" r="180" fill="none" stroke="${SIGNAL}" stroke-width="2" opacity="0.3"/>
      <circle cx="400" cy="300" r="120" fill="none" stroke="${SIGNAL}" stroke-width="2" opacity="0.55"/>
      <image href="${logoUri}" x="290" y="190" width="220" height="220"/>
      <rect x="60" y="560" width="680" height="160" rx="12" fill="${MID}" stroke="${SIGNAL}" stroke-width="2"/>
      <text x="400" y="620" text-anchor="middle" fill="${SIGNAL}" font-family="Arial Black, Impact, sans-serif" font-size="36">AUTONOMOUS ROUTING</text>
      <text x="400" y="675" text-anchor="middle" fill="${WHITE}" font-family="Arial, sans-serif" font-size="24" font-weight="700">Max liquidity. Min friction.</text>
    `
      ),
  },
  {
    file: "meme-trust.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="${MID}"/>
      <rect x="120" y="100" width="560" height="480" rx="12" fill="${DARK}" stroke="${SIGNAL}" stroke-width="3"/>
      <image href="${logoUri}" x="290" y="180" width="220" height="220"/>
      <text x="400" y="460" text-anchor="middle" fill="${SIGNAL}" font-family="Courier New, monospace" font-size="18" letter-spacing="3">agent.runtime — active</text>
      <text x="400" y="660" text-anchor="middle" fill="${SIGNAL}" font-family="Arial Black, Impact, sans-serif" font-size="40">TRUST LAYER</text>
      <text x="400" y="720" text-anchor="middle" fill="${WHITE}" font-family="Arial, sans-serif" font-size="24">AI agent. On-chain.</text>
    `
      ),
  },
  {
    file: "meme-price.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="${DARK}"/>
      <text x="400" y="90" text-anchor="middle" fill="${SIGNAL}" font-family="Courier New, monospace" font-size="28" letter-spacing="4">LIVE PRICE FEED</text>
      <image href="${logoUri}" x="300" y="120" width="200" height="200"/>
      <g transform="translate(120,380)">
        <rect x="0" y="160" width="60" height="80" fill="${SIGNAL}" opacity="0.5"/>
        <rect x="90" y="120" width="60" height="120" fill="${SIGNAL}" opacity="0.65"/>
        <rect x="180" y="90" width="60" height="150" fill="${SIGNAL}" opacity="0.8"/>
        <rect x="270" y="40" width="60" height="200" fill="${SIGNAL}"/>
        <rect x="360" y="70" width="60" height="170" fill="${SIGNAL}" opacity="0.85"/>
        <rect x="450" y="20" width="60" height="220" fill="${SIGNAL}"/>
        <polyline points="30,180 120,140 210,110 300,50 390,80 480,30" fill="none" stroke="#fff" stroke-width="5"/>
        <polygon points="480,30 455,45 475,55" fill="#fff"/>
      </g>
      <text x="400" y="700" text-anchor="middle" fill="${WHITE}" font-family="Arial Black, Impact, sans-serif" font-size="32">ON-CHAIN vs REAL</text>
      <text x="400" y="750" text-anchor="middle" fill="${SIGNAL}" font-family="Arial, sans-serif" font-size="26">Agent scores. Live.</text>
    `
      ),
  },
  {
    file: "meme-unlock.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="url(#bg)"/>
      <rect x="100" y="160" width="600" height="480" rx="16" fill="${DARK}" stroke="${SIGNAL}" stroke-width="3"/>
      <image href="${logoUri}" x="290" y="200" width="220" height="220"/>
      <text x="400" y="480" text-anchor="middle" fill="${SIGNAL}" font-family="Arial Black, Impact, sans-serif" font-size="40">UNLOCKING</text>
      <text x="400" y="540" text-anchor="middle" fill="${WHITE}" font-family="Arial Black, Impact, sans-serif" font-size="32">TOKENIZED EQUITIES</text>
      <text x="400" y="600" text-anchor="middle" fill="${SIGNAL}" font-family="Courier New, monospace" font-size="18" letter-spacing="3">VIA AI AGENT</text>
    `
      ),
  },
  {
    file: "meme-liquidity.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="${DARK}"/>
      <text x="400" y="100" text-anchor="middle" fill="${WHITE}" font-family="Arial Black, Impact, sans-serif" font-size="44">MAX LIQUIDITY</text>
      <text x="400" y="155" text-anchor="middle" fill="${SIGNAL}" font-family="Arial Black, Impact, sans-serif" font-size="44">MIN FRICTION</text>
      <image href="${logoUri}" x="250" y="220" width="300" height="300"/>
      <rect x="140" y="580" width="520" height="100" rx="12" fill="${SIGNAL}"/>
      <text x="400" y="645" text-anchor="middle" fill="${DARK}" font-family="Arial Black, Impact, sans-serif" font-size="36">$Letitcook</text>
    `
      ),
  },
  {
    file: "meme-hood.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="${SIGNAL}"/>
      <rect x="40" y="40" width="720" height="720" fill="none" stroke="${DARK}" stroke-width="8"/>
      <image href="${logoUri}" x="220" y="100" width="360" height="360"/>
      <text x="400" y="540" text-anchor="middle" fill="${DARK}" font-family="Arial Black, Impact, sans-serif" font-size="36">ROBINHOOD</text>
      <text x="400" y="590" text-anchor="middle" fill="${DARK}" font-family="Arial Black, Impact, sans-serif" font-size="36">TRADING AGENT</text>
      <text x="400" y="670" text-anchor="middle" fill="${DARK}" font-family="Courier New, monospace" font-size="20" font-weight="700" letter-spacing="3">SCAN · SIGNAL · EXECUTE</text>
    `
      ),
  },
  {
    file: "meme-arrow.svg",
    build: () =>
      svg(
        800,
        800,
        `
      <rect width="800" height="800" fill="${GREEN}"/>
      <path d="M120 560 L280 420 L400 480 L560 240 L680 180" fill="none" stroke="${SIGNAL}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>
      <polygon points="680,180 620,190 640,240" fill="${SIGNAL}"/>
      <image href="${logoUri}" x="300" y="40" width="200" height="200"/>
      <text x="400" y="680" text-anchor="middle" fill="${SIGNAL}" font-family="Arial Black, Impact, sans-serif" font-size="48">AGENT ONLINE</text>
      <text x="400" y="740" text-anchor="middle" fill="${WHITE}" font-family="Arial, sans-serif" font-size="26">Robinhood Chain. Autonomous.</text>
    `
      ),
  },
];

for (const m of memes) {
  fs.writeFileSync(path.join(outDir, m.file), m.build());
  console.log("wrote", m.file);
}
console.log("done", memes.length);
