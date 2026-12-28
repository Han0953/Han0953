/**
 * mhdrhn. — Redline Field Notes Theme Tokens & SVG Utilities
 * Synced directly with D:\Project Website\mhdrhn\src\app\globals.css
 */

const THEMES = {
  light: {
    mode: "light",
    bg: "#F3F0E9",
    surface: "#E8E4DC",
    surfaceAlt: "#FAF8F4",
    ink: "#000000",
    inkSoft: "#262522",
    muted: "#58554F",
    subtle: "#827C72",
    rule: "#C8C2B7",
    ruleSoft: "#DDD8CE",
    brand: "#C92632",
    accent: "#C92632",
    accentSoft: "#F3D8DA",
    onBrand: "#F3F0E9",
    ghostTrace: "#A69F93",
    heat: ["#E3DED4", "#F0BDC1", "#E27D86", "#D6424E", "#C92632"],
    langPalette: ["#C92632", "#1A1A1A", "#58554F", "#8C3B42", "#9A9388"],
  },
  dark: {
    mode: "dark",
    bg: "#0B0B0D",
    surface: "#141417",
    surfaceAlt: "#1B1B1F",
    ink: "#F3F0E9",
    inkSoft: "#DFDCD4",
    muted: "#B4B0A8",
    subtle: "#77736C",
    rule: "#32302D",
    ruleSoft: "#21201E",
    brand: "#C92632",
    accent: "#FF5562",
    accentSoft: "#361317",
    onBrand: "#F3F0E9",
    ghostTrace: "#4C4944",
    heat: ["#1A1A1E", "#4A141A", "#7E1C26", "#B82431", "#FF5562"],
    langPalette: ["#FF5562", "#F3F0E9", "#9A958D", "#C92632", "#5D5953"],
  },
};

const FONTS = {
  display: "'Syne', 'Space Grotesk', 'Segoe UI', -apple-system, BlinkMacSystemFont, Arial, sans-serif",
  sans: "'Manrope', 'Segoe UI', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
};

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function truncate(str, max) {
  const s = String(str ?? "").trim();
  if (s.length <= max) return s;
  return s.slice(0, Math.max(1, max - 1)).trimEnd() + "…";
}

/**
 * Generates an SVG sine / pulse / pwm waveform path matching FooterSignalScope.tsx
 */
function buildOscilloscopePath({
  x0 = 0,
  yMid = 50,
  width = 300,
  amp = 22,
  phase = 0,
  cycles = 3.5,
  samples = 84,
  mode = "sine",
}) {
  let d = "";
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const x = x0 + u * width;
    let y = yMid;
    if (mode === "sine") {
      const t = u * Math.PI * 2 * cycles - phase;
      const carrier = Math.sin(t) * 0.78 + Math.sin(t * 2.1 + 0.7) * 0.22;
      const env = 0.72 + 0.28 * Math.sin(u * Math.PI);
      y = yMid - carrier * amp * env;
    } else if (mode === "pulse") {
      const cycle = ((u * cycles - phase / (Math.PI * 2)) % 1 + 1) % 1;
      let v = 0;
      if (cycle < 0.08) v = Math.sin((cycle / 0.08) * Math.PI) * 0.95;
      else if (cycle < 0.16) v = -Math.sin(((cycle - 0.08) / 0.08) * Math.PI) * 0.45;
      else if (cycle < 0.26) v = Math.sin(((cycle - 0.16) / 0.1) * Math.PI) * 0.22;
      y = yMid - v * amp * 1.1;
    }
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/**
 * Corner registration brackets inspired by .portrait-window on mhdrhn.vercel.app
 */
function cornerBrackets(x, y, w, h, size, color, strokeWidth = 1.6) {
  return `
    <path d="M${x} ${y + size} L${x} ${y} L${x + size} ${y}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"/>
    <path d="M${x + w - size} ${y + h} L${x + w} ${y + h} L${x + w} ${y + h - size}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"/>
  `;
}

/**
 * Signature crimson + registration crosshair from mhdrhn.vercel.app
 */
function crosshair(cx, cy, r = 3.5, color = "#C92632") {
  return `<path d="M${cx - r} ${cy} L${cx + r} ${cy} M${cx} ${cy - r} L${cx} ${cy + r}" stroke="${color}" stroke-width="1.25" stroke-linecap="square"/>`;
}

module.exports = {
  THEMES,
  FONTS,
  esc,
  truncate,
  buildOscilloscopePath,
  cornerBrackets,
  crosshair,
};
