/**
 * Generates all static dual-theme (dark & light) animated SVGs for Han0953 GitHub Profile
 * Design system: mhdrhn. — Redline Field Notes (Electronics · Code · Research)
 */

const fs = require("fs");
const path = require("path");
const {
  THEMES,
  FONTS,
  esc,
  buildOscilloscopePath,
  cornerBrackets,
  crosshair,
} = require("./themes");

const ASSETS_DIR = path.join(__dirname, "..", "assets");
fs.mkdirSync(ASSETS_DIR, { recursive: true });

function writeSvg(filename, svg) {
  fs.writeFileSync(path.join(ASSETS_DIR, filename), svg.trim() + "\n", "utf8");
}

/* ============================================================================
 * 1. HERO BANNER — Animated Signal Core & Oscilloscope Editorial Header (960 × 312)
 * ========================================================================== */
function renderHero(t) {
  const waveMain = buildOscilloscopePath({
    x0: 0,
    yMid: 56,
    width: 608,
    amp: 28,
    phase: 0,
    cycles: 4,
    samples: 112,
    mode: "sine",
  });
  const waveGhost = buildOscilloscopePath({
    x0: 0,
    yMid: 56,
    width: 608,
    amp: 24,
    phase: 0.7,
    cycles: 4,
    samples: 112,
    mode: "sine",
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 312" width="960" height="312" role="img" aria-label="Muhammad Rehan — Creative Engineering, IoT and Full-Stack Web">
  <defs>
    <clipPath id="scope-clip-${t.mode}">
      <rect x="614" y="64" width="304" height="112" rx="1"/>
    </clipPath>
    <linearGradient id="hero-sweep-${t.mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.onBrand}" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
    <style>
      .scope-wave { animation: scope-scroll 4.8s linear infinite; }
      .scope-ghost { animation: scope-scroll 7.2s linear infinite; }
      .scope-probe { animation: probe-scan 6.4s ease-in-out infinite; }
      .top-sweep { animation: sweep-x 5.4s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
      .pulse-dot { animation: pulse-op 2.2s ease-in-out infinite; }
      .pulse-ring { transform-box: fill-box; transform-origin: center; animation: ring-expand 2.2s ease-out infinite; }
      .period-beat { animation: period-op 3.6s ease-in-out infinite; }
      .trace-flow { animation: dash-flow 1.8s linear infinite; }
      .signal-travel { animation: travel-x 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
      .node-1 { animation: node-lit-1 3.6s ease-in-out infinite; }
      .node-2 { animation: node-lit-2 3.6s ease-in-out infinite; }
      .node-3 { animation: node-lit-3 3.6s ease-in-out infinite; }
      @keyframes scope-scroll {
        from { transform: translateX(0px); }
        to { transform: translateX(-152px); }
      }
      @keyframes probe-scan {
        0%, 100% { transform: translateX(0px); opacity: 0.72; }
        50% { transform: translateX(240px); opacity: 1; }
      }
      @keyframes sweep-x {
        0% { transform: translateX(-220px); }
        100% { transform: translateX(1180px); }
      }
      @keyframes pulse-op {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.3; }
      }
      @keyframes ring-expand {
        0% { transform: scale(1); opacity: 0.75; }
        100% { transform: scale(2.8); opacity: 0; }
      }
      @keyframes period-op {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.42; }
      }
      @keyframes dash-flow {
        from { stroke-dashoffset: 20; }
        to { stroke-dashoffset: 0; }
      }
      @keyframes travel-x {
        0% { transform: translateX(0px); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateX(244px); opacity: 0; }
      }
      @keyframes node-lit-1 {
        0%, 100% { stroke: ${t.accent}; }
        38%, 85% { stroke: ${t.rule}; }
      }
      @keyframes node-lit-2 {
        0%, 28%, 72%, 100% { stroke: ${t.rule}; }
        45%, 58% { stroke: ${t.accent}; }
      }
      @keyframes node-lit-3 {
        0%, 62%, 100% { stroke: ${t.rule}; }
        78%, 92% { stroke: ${t.accent}; }
      }
      @media (prefers-reduced-motion: reduce) {
        .scope-wave, .scope-ghost, .scope-probe, .top-sweep, .pulse-dot, .pulse-ring, .period-beat, .trace-flow, .signal-travel, .node-1, .node-2, .node-3 { animation: none !important; }
      }
    </style>
  </defs>

  <!-- Base Canvas & Architectural Hairline Frame -->
  <rect width="960" height="312" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Top Crimson Accent Strip + Traveling Sheen -->
  <rect x="0" y="0" width="960" height="3" fill="${t.brand}"/>
  <rect x="0" y="0" width="180" height="3" fill="url(#hero-sweep-${t.mode})" class="top-sweep"/>

  <!-- Right Panel Surface -->
  <rect x="590" y="3" width="369" height="308" fill="${t.surface}"/>
  <line x1="590" y1="3" x2="590" y2="311" stroke="${t.rule}" stroke-width="1"/>

  <!-- Top Header Strip (Left) -->
  <g transform="translate(32, 26)">
    <!-- Wordmark Chip <Rehan/> -->
    <rect x="0" y="0" width="96" height="28" rx="2" fill="${t.surfaceAlt}" stroke="${t.rule}" stroke-width="1"/>
    <text x="48" y="18.5" text-anchor="middle" font-family="${FONTS.display}" font-size="13.5" font-weight="700" letter-spacing="-0.4">
      <tspan fill="${t.accent}">&lt;</tspan><tspan fill="${t.ink}">Rehan</tspan><tspan fill="${t.accent}">/&gt;</tspan>
    </text>

    <!-- Eyebrow -->
    <text x="114" y="18" font-family="${FONTS.mono}" font-size="10.5" font-weight="600" letter-spacing="1.6" fill="${t.muted}">ELECTRONICS · CODE · RESEARCH</text>
  </g>

  <!-- Main Display Identity (Left) -->
  <g transform="translate(32, 92)">
    <text x="0" y="0" font-family="${FONTS.mono}" font-size="11" font-weight="600" letter-spacing="1.2" fill="${t.accent}">HI, IT’S ME</text>
    <text x="0" y="44" font-family="${FONTS.display}" font-size="44" font-weight="700" letter-spacing="-1.6" fill="${t.ink}">Muhammad Rehan<tspan fill="${t.brand}" class="period-beat">.</tspan></text>

    <!-- Positioning Line -->
    <text x="0" y="76" font-family="${FONTS.sans}" font-size="15.5" font-weight="500" fill="${t.inkSoft}">Creative Engineering — IoT, Embedded Systems &amp; Full-Stack Web</text>
    <text x="0" y="99" font-family="${FONTS.sans}" font-size="13" fill="${t.muted}">Building systems by designing, wiring, coding, and testing ideas in the real world.</text>
  </g>

  <!-- Spec Metadata Strip (Bottom Left) -->
  <line x1="32" y1="222" x2="558" y2="222" stroke="${t.rule}" stroke-width="1"/>
  <g transform="translate(32, 244)" font-family="${FONTS.mono}">
    <text x="0" y="0" font-size="9.5" letter-spacing="1.1" fill="${t.subtle}">AFFILIATION</text>
    <text x="0" y="18" font-size="11.5" font-weight="600" fill="${t.ink}">PVTE · UMRI (GPA 3.85)</text>

    <line x1="192" y1="-10" x2="192" y2="24" stroke="${t.rule}" stroke-width="1"/>
    <text x="208" y="0" font-size="9.5" letter-spacing="1.1" fill="${t.subtle}">PRIMARY FOCUS</text>
    <text x="208" y="18" font-size="11.5" font-weight="600" fill="${t.ink}">IoT · Embedded · Web</text>

    <line x1="406" y1="-10" x2="406" y2="24" stroke="${t.rule}" stroke-width="1"/>
    <text x="422" y="0" font-size="9.5" letter-spacing="1.1" fill="${t.subtle}">BASE</text>
    <text x="422" y="18" font-size="11.5" font-weight="600" fill="${t.ink}">Pekanbaru, ID</text>
  </g>

  <!-- Bottom Coordinate Bar (Left) -->
  <g transform="translate(32, 294)" font-family="${FONTS.mono}" font-size="10" fill="${t.subtle}">
    <circle cx="4" cy="-3.5" r="3" fill="none" stroke="${t.accent}" stroke-width="1" class="pulse-ring"/>
    <circle cx="4" cy="-3.5" r="3" fill="${t.accent}" class="pulse-dot"/>
    <text x="15" y="0" fill="${t.muted}">0.5066° N · 101.4478° E · WIB</text>
    <text x="526" y="0" text-anchor="end" font-weight="600" fill="${t.ink}">mhdrhn<tspan fill="${t.accent}">.</tspan>vercel.app</text>
  </g>

  <!-- Right Panel: Signal Core Oscilloscope -->
  <g transform="translate(614, 30)">
    <circle cx="5" cy="9" r="3" fill="none" stroke="${t.accent}" stroke-width="1" class="pulse-ring"/>
    <circle cx="5" cy="9" r="3" fill="${t.accent}" class="pulse-dot"/>
    <text x="16" y="13" font-family="${FONTS.mono}" font-size="10" font-weight="600" letter-spacing="1.2" fill="${t.ink}">SIGNAL CORE · CH1</text>
    <text x="304" y="13" text-anchor="end" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="0.9" fill="${t.muted}">SINE · PULSE · PWM</text>
  </g>

  <!-- Oscilloscope Viewport -->
  <rect x="614" y="64" width="304" height="112" rx="1" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Calibrated Graticule -->
  <g stroke="${t.ruleSoft}" stroke-width="1">
    <line x1="614" y1="120" x2="918" y2="120" stroke="${t.rule}"/>
    <line x1="614" y1="92" x2="918" y2="92" stroke-dasharray="3 4"/>
    <line x1="614" y1="148" x2="918" y2="148" stroke-dasharray="3 4"/>
    <line x1="690" y1="64" x2="690" y2="176" stroke-dasharray="2 5"/>
    <line x1="766" y1="64" x2="766" y2="176" stroke-dasharray="2 5"/>
    <line x1="842" y1="64" x2="842" y2="176" stroke-dasharray="2 5"/>
  </g>
  <!-- Animated Dual Traces + Scanning Vertical Probe -->
  <g clip-path="url(#scope-clip-${t.mode})">
    <g transform="translate(614, 64)">
      <path d="${waveGhost}" fill="none" stroke="${t.ghostTrace}" stroke-width="1.2" opacity="0.5" class="scope-ghost"/>
      <path d="${waveMain}" fill="none" stroke="${t.accent}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="scope-wave"/>
    </g>
    <g class="scope-probe">
      <line x1="646" y1="68" x2="646" y2="172" stroke="${t.accent}" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>
      <circle cx="646" cy="120" r="3.2" fill="${t.brand}" stroke="${t.bg}" stroke-width="1.3"/>
    </g>
  </g>
  <!-- Corner Registration Brackets on Oscilloscope -->
  ${cornerBrackets(614, 64, 304, 112, 12, t.accent, 1.8)}
  <text x="622" y="77" font-family="${FONTS.mono}" font-size="9" fill="${t.subtle}">+5V</text>
  <text x="910" y="170" text-anchor="end" font-family="${FONTS.mono}" font-size="9" fill="${t.subtle}">10ms/div</text>

  <!-- Sense -> Compute -> Build Process Diagram -->
  <g transform="translate(614, 204)">
    <text x="0" y="0" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="1.2" fill="${t.subtle}">ENGINEERING LOOP</text>

    <!-- Connecting Trace -->
    <line x1="30" y1="30" x2="274" y2="30" stroke="${t.rule}" stroke-width="1.5"/>
    <line x1="30" y1="30" x2="274" y2="30" stroke="${t.accent}" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.75" class="trace-flow"/>
    <!-- Animated Travelling Signal Pulse -->
    <circle cx="30" cy="30" r="3.6" fill="${t.accent}" class="signal-travel"/>

    <!-- Node 01: SENSE -->
    <rect x="0" y="16" width="84" height="58" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1.2" class="node-1"/>
    <circle cx="12" cy="30" r="3.5" fill="${t.accent}"/>
    <text x="22" y="33" font-family="${FONTS.mono}" font-size="9.5" font-weight="700" fill="${t.accent}">01</text>
    <text x="12" y="52" font-family="${FONTS.display}" font-size="12" font-weight="700" fill="${t.ink}">Sense</text>
    <text x="12" y="65" font-family="${FONTS.mono}" font-size="8.5" fill="${t.muted}">Hardware</text>

    <!-- Node 02: COMPUTE -->
    <rect x="110" y="16" width="84" height="58" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1.2" class="node-2"/>
    <circle cx="122" cy="30" r="3.5" fill="${t.accent}"/>
    <text x="132" y="33" font-family="${FONTS.mono}" font-size="9.5" font-weight="700" fill="${t.accent}">02</text>
    <text x="122" y="52" font-family="${FONTS.display}" font-size="12" font-weight="700" fill="${t.ink}">Compute</text>
    <text x="122" y="65" font-family="${FONTS.mono}" font-size="8.5" fill="${t.muted}">Logic/IoT</text>

    <!-- Node 03: BUILD -->
    <rect x="220" y="16" width="84" height="58" rx="2" fill="${t.bg}" stroke="${t.brand}" stroke-width="1.2" class="node-3"/>
    <circle cx="232" cy="30" r="3.5" fill="${t.accent}"/>
    <text x="242" y="33" font-family="${FONTS.mono}" font-size="9.5" font-weight="700" fill="${t.accent}">03</text>
    <text x="232" y="52" font-family="${FONTS.display}" font-size="12" font-weight="700" fill="${t.ink}">Build</text>
    <text x="232" y="65" font-family="${FONTS.mono}" font-size="8.5" fill="${t.muted}">Ship Web</text>
  </g>
</svg>`;
}

/* ============================================================================
 * 2. EDITORIAL ACTION BUTTONS (5 buttons, 184 × 44, subtle tactile motion)
 * ========================================================================== */
const BUTTONS = [
  { id: "portfolio", label: "PORTFOLIO", sub: "mhdrhn.", primary: true },
  { id: "projects", label: "PROJECTS", sub: "26 Archive", primary: false },
  { id: "instagram", label: "INSTAGRAM", sub: "@xhzystray", primary: false },
  { id: "email", label: "EMAIL", sub: "Direct Mail", primary: false },
  { id: "contact", label: "CONTACT", sub: "Let’s Talk", primary: false },
];

function renderButton(btn, idx, t) {
  const fill = btn.primary ? t.brand : t.surface;
  const stroke = btn.primary ? t.brand : t.rule;
  const titleColor = btn.primary ? t.onBrand : t.ink;
  const subColor = btn.primary ? t.onBrand : t.muted;
  const dotColor = btn.primary ? t.onBrand : t.accent;
  const arrowColor = btn.primary ? t.onBrand : t.accent;
  const delay = (idx * 0.45).toFixed(2);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 44" width="184" height="44" role="img" aria-label="${esc(btn.label)}">
  <defs>
    <clipPath id="btn-clip-${btn.id}-${t.mode}">
      <rect x="0.5" y="0.5" width="183" height="43" rx="2"/>
    </clipPath>
    <linearGradient id="btn-sheen-${btn.id}-${t.mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <style>
      .btn-dot { animation: bdot 3.2s ease-in-out ${delay}s infinite; }
      .btn-sheen { animation: bsheen 4.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
      .btn-arr { animation: barr 3.6s ease-in-out ${delay}s infinite; }
      @keyframes bdot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      @keyframes bsheen { 0%, 60% { transform: translateX(-110px); } 100% { transform: translateX(240px); } }
      @keyframes barr { 0%, 75%, 100% { transform: translate(0px, 0px); } 88% { transform: translate(2px, -2px); } }
      @media (prefers-reduced-motion: reduce) {
        .btn-dot, .btn-sheen, .btn-arr { animation: none !important; }
      }
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="183" height="43" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
  ${
    btn.primary
      ? `<g clip-path="url(#btn-clip-${btn.id}-${t.mode})"><polygon points="0,0 56,0 32,44 -24,44" fill="url(#btn-sheen-${btn.id}-${t.mode})" class="btn-sheen"/></g>`
      : ""
  }
  <rect x="12" y="13" width="5" height="5" fill="${dotColor}" class="btn-dot"/>
  <text x="24" y="19" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" letter-spacing="1.1" fill="${titleColor}">${esc(btn.label)}</text>
  <text x="24" y="33" font-family="${FONTS.sans}" font-size="10.5" font-weight="500" fill="${subColor}" opacity="${btn.primary ? "0.92" : "1"}">${esc(btn.sub)}</text>
  <path d="M161 17 L169 17 L169 25 M169 17 L160 26" fill="none" stroke="${arrowColor}" stroke-width="1.6" stroke-linecap="square" class="${btn.primary ? "btn-arr" : ""}"/>
</svg>`;
}

/* ============================================================================
 * 3. SIGNATURE REDLINE SECTION DIVIDERS (960 × 28, rotating + & signal pulse)
 * ========================================================================== */
const DIVIDERS = [
  { id: "01", tag: "[[ 01 / PROFILE ]]" },
  { id: "02", tag: "[[ 02 / CORE STACK & HARDWARE ]]" },
  { id: "03", tag: "[[ 03 / SELECTED WORKS · 3×3 ]]" },
  { id: "04", tag: "[[ 04 / GITHUB TELEMETRY ]]" },
  { id: "05", tag: "[[ 05 / SIGNAL SNAKE ]]" },
];

function renderDivider(div, idx, t) {
  const tagWidth = div.tag.length * 7.2 + 16;
  const lineEnd = 960 - tagWidth - 8;
  const marks = [12, 200, 390, 580].filter((x) => x < lineEnd - 24);
  const gap = 9;
  const segments = [];
  let cursor = 0;
  for (const mx of marks) {
    if (mx - gap > cursor) {
      segments.push(`<line x1="${cursor}" y1="14" x2="${mx - gap}" y2="14" stroke="${t.rule}" stroke-width="1"/>`);
    }
    cursor = mx + gap;
  }
  if (lineEnd > cursor) {
    segments.push(`<line x1="${cursor}" y1="14" x2="${lineEnd}" y2="14" stroke="${t.rule}" stroke-width="1"/>`);
  }
  const travelDist = Math.max(120, Math.round(lineEnd - 30));
  const delay = (idx * 0.9).toFixed(1);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 28" width="960" height="28" role="presentation">
  <defs>
    <style>
      .xhair { transform-box: fill-box; transform-origin: center; animation: xspin 7.5s cubic-bezier(0.65, 0, 0.35, 1) ${delay}s infinite; }
      .div-pulse { animation: dpulse 6.2s ease-in-out ${delay}s infinite; }
      @keyframes xspin {
        0%, 72% { transform: rotate(0deg); }
        86%, 100% { transform: rotate(90deg); }
      }
      @keyframes dpulse {
        0% { transform: translateX(0px); opacity: 0; }
        12% { opacity: 0.9; }
        82% { opacity: 0.9; }
        100% { transform: translateX(${travelDist}px); opacity: 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .xhair, .div-pulse { animation: none !important; }
      }
    </style>
  </defs>
  ${segments.join("\n  ")}
  <rect x="0" y="13" width="28" height="2" fill="${t.accent}" class="div-pulse"/>
  ${marks.map((x) => `<g class="xhair">${crosshair(x, 14, 3.8, t.accent)}</g>`).join("\n  ")}
  <text x="960" y="18" text-anchor="end" font-family="${FONTS.mono}" font-size="11" font-weight="600" letter-spacing="1.2" fill="${t.muted}">${esc(div.tag)}</text>
</svg>`;
}

/* ============================================================================
 * 4. COUNTER-SCROLLING TECH MARQUEES (960 × 54)
 * ========================================================================== */
const MARQUEE_ROW_1 = [
  { name: "TypeScript", kind: "code" },
  { name: "JavaScript", kind: "code" },
  { name: "React", kind: "web" },
  { name: "Next.js", kind: "web" },
  { name: "Tailwind CSS", kind: "web" },
  { name: "Laravel", kind: "web" },
  { name: "PHP", kind: "code" },
  { name: "Python", kind: "code" },
  { name: "C++", kind: "code" },
  { name: "MySQL", kind: "data" },
  { name: "Supabase", kind: "data" },
  { name: "GSAP", kind: "web" },
];

const MARQUEE_ROW_2 = [
  { name: "ESP32", kind: "hw" },
  { name: "ESP8266", kind: "hw" },
  { name: "Arduino", kind: "hw" },
  { name: "STM32", kind: "hw" },
  { name: "MQTT", kind: "iot" },
  { name: "Blynk", kind: "iot" },
  { name: "VS Code", kind: "tool" },
  { name: "Git", kind: "tool" },
  { name: "Arduino IDE", kind: "tool" },
  { name: "Wokwi", kind: "tool" },
  { name: "Android Studio", kind: "tool" },
  { name: "Canva", kind: "tool" },
];

function renderMarquee(items, direction, label, id, t) {
  const gap = 10;
  const chipHeight = 32;
  const chipY = 11;
  let x = 0;
  const measured = items.map((item) => {
    const w = Math.max(76, Math.round(item.name.length * 7.6 + 34));
    const entry = { ...item, x, w };
    x += w + gap;
    return entry;
  });
  const trackWidth = x;

  const renderTrack = (offsetX) =>
    measured
      .map((item) => {
        const cx = offsetX + item.x;
        const isPrimary =
          item.kind === "hw" ||
          item.kind === "iot" ||
          item.name === "TypeScript" ||
          item.name === "Next.js" ||
          item.name === "React" ||
          item.name === "Laravel";
        const dotFill = isPrimary ? t.accent : t.subtle;
        return `<g transform="translate(${cx}, ${chipY})">
          <rect x="0" y="0" width="${item.w}" height="${chipHeight}" rx="2" fill="${t.surface}" stroke="${t.rule}" stroke-width="1"/>
          <rect x="11" y="13.5" width="5" height="5" fill="${dotFill}"/>
          <text x="23" y="20" font-family="${FONTS.mono}" font-size="11.5" font-weight="600" fill="${t.ink}">${esc(item.name)}</text>
        </g>`;
      })
      .join("\n");

  const fromX = direction === "left" ? 0 : -trackWidth;
  const toX = direction === "left" ? -trackWidth : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 54" width="960" height="54" role="img" aria-label="${esc(label)}">
  <defs>
    <clipPath id="mq-clip-${id}-${t.mode}">
      <rect x="144" y="0" width="816" height="54"/>
    </clipPath>
    <linearGradient id="mq-fade-l-${id}-${t.mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.bg}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.bg}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="mq-fade-r-${id}-${t.mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.bg}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${t.bg}" stop-opacity="1"/>
    </linearGradient>
    <style>
      .mq-track-${id} { animation: mq-${id} 32s linear infinite; }
      .mq-dot { animation: mqd 2.4s ease-in-out infinite; }
      @keyframes mq-${id} {
        from { transform: translateX(${fromX}px); }
        to { transform: translateX(${toX}px); }
      }
      @keyframes mqd { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      @media (prefers-reduced-motion: reduce) {
        .mq-track-${id}, .mq-dot { animation: none !important; }
      }
    </style>
  </defs>

  <rect width="960" height="54" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Fixed Left Domain Tag -->
  <rect x="0" y="0" width="144" height="54" fill="${t.surface}"/>
  <line x1="144" y1="0" x2="144" y2="54" stroke="${t.rule}" stroke-width="1"/>
  <rect x="14" y="23.5" width="6" height="6" fill="${t.brand}" class="mq-dot"/>
  <text x="27" y="30.5" font-family="${FONTS.mono}" font-size="10" font-weight="700" letter-spacing="1.1" fill="${t.ink}">${esc(label)}</text>

  <!-- Scrolling Strip -->
  <g clip-path="url(#mq-clip-${id}-${t.mode})">
    <g transform="translate(154, 0)">
      <g class="mq-track-${id}">
        ${renderTrack(0)}
        ${renderTrack(trackWidth)}
      </g>
    </g>
  </g>

  <!-- Subtle Edge Fades -->
  <rect x="145" y="1" width="28" height="52" fill="url(#mq-fade-l-${id}-${t.mode})"/>
  <rect x="928" y="1" width="31" height="52" fill="url(#mq-fade-r-${id}-${t.mode})"/>
</svg>`;
}

/* ============================================================================
 * 5. 4-PILLAR ENGINEERING & HARDWARE MATRIX (960 × 184, sequential scan bar)
 * ========================================================================== */
const PILLARS = [
  {
    index: "01",
    letter: "E",
    title: "Electronics",
    sub: "HARDWARE & LAB",
    items: ["Circuit Design & Wiring", "Sensor Integration", "Electrical Measurement", "Lab Practice & Debug"],
  },
  {
    index: "02",
    letter: "I",
    title: "Embedded & IoT",
    sub: "CONNECTED DEVICES",
    items: ["ESP32 · ESP8266 · STM32", "Arduino Uno & Nano", "MQTT · Blynk Cloud API", "Automation & Telemetry"],
  },
  {
    index: "03",
    letter: "W",
    title: "Web & Systems",
    sub: "FULL-STACK BUILD",
    items: ["TypeScript · React · Next", "Laravel 12 · PHP · MySQL", "Supabase · REST APIs", "Tailwind CSS · GSAP"],
  },
  {
    index: "04",
    letter: "R",
    title: "Research",
    sub: "PROTOTYPING & LAB",
    items: ["Technical Prototyping", "System Experimentation", "IoT Telehealth & Control", "PKM & Documentation"],
  },
];

function renderPillars(t) {
  const colW = 240;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 184" width="960" height="184" role="img" aria-label="Core Engineering Pillars: Electronics, Embedded &amp; IoT, Web &amp; Systems, Research">
  <defs>
    <style>
      .pillar-bar { animation: pscan 12s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
      .pdot-0 { animation: pblink 12s ease-in-out 0s infinite; }
      .pdot-1 { animation: pblink 12s ease-in-out 3s infinite; }
      .pdot-2 { animation: pblink 12s ease-in-out 6s infinite; }
      .pdot-3 { animation: pblink 12s ease-in-out 9s infinite; }
      @keyframes pscan {
        0%, 20% { transform: translateX(0px); }
        25%, 45% { transform: translateX(240px); }
        50%, 70% { transform: translateX(480px); }
        75%, 95% { transform: translateX(720px); }
        100% { transform: translateX(0px); }
      }
      @keyframes pblink {
        0%, 22% { opacity: 1; }
        28%, 95% { opacity: 0.35; }
        100% { opacity: 1; }
      }
      @media (prefers-reduced-motion: reduce) {
        .pillar-bar, .pdot-0, .pdot-1, .pdot-2, .pdot-3 { animation: none !important; }
      }
    </style>
  </defs>
  <rect width="960" height="184" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Active Column Top Redline Scanner -->
  <rect x="0" y="0" width="240" height="2.5" fill="${t.brand}" class="pillar-bar"/>
  ${PILLARS.map((p, idx) => {
    const x = idx * colW;
    return `
    <g transform="translate(${x}, 0)">
      ${idx > 0 ? `<line x1="0" y1="0" x2="0" y2="184" stroke="${t.rule}" stroke-width="1"/>` : ""}
      <!-- Subtle Architectural Watermark Letter -->
      <text x="218" y="66" text-anchor="end" font-family="${FONTS.display}" font-size="64" font-weight="700" fill="${t.surface}" stroke="${t.ruleSoft}" stroke-width="1">${p.letter}</text>
      <!-- Top Index + Sub -->
      <text x="18" y="26" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" fill="${t.accent}">${p.index}</text>
      <text x="40" y="26" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="0.9" fill="${t.subtle}">${esc(p.sub)}</text>
      <!-- Pillar Title -->
      <text x="18" y="54" font-family="${FONTS.display}" font-size="18.5" font-weight="700" letter-spacing="-0.4" fill="${t.ink}">${esc(p.title)}<tspan fill="${t.accent}">.</tspan></text>
      <line x1="18" y1="68" x2="222" y2="68" stroke="${t.ruleSoft}" stroke-width="1"/>
      <!-- Bullet Items -->
      ${p.items
        .map(
          (item, i) => `
      <rect x="18" y="${84 + i * 22}" width="4" height="4" fill="${i === 0 ? t.accent : t.subtle}" class="${i === 0 ? `pdot-${idx}` : ""}"/>
      <text x="30" y="${89.5 + i * 22}" font-family="${FONTS.sans}" font-size="11.5" font-weight="500" fill="${t.inkSoft}">${esc(item)}</text>`
        )
        .join("")}
    </g>`;
  }).join("")}
</svg>`;
}

/* ============================================================================
 * 6. 3×3 SELECTED WORKS CARDS (9 Web & IoT Projects, bespoke animated motifs)
 * ========================================================================== */
const PROJECTS = [
  {
    id: "01",
    slug: "vircuit",
    domain: "WEB · 2026",
    badge: "★ 3RD FESTRA UNRI",
    badgeHighlight: true,
    title: "Vircuit",
    desc1: "Virtual browser lab for electronics,",
    desc2: "Arduino/ESP32 simulation & AI debug.",
    stack: "Next.js · TypeScript · React Flow · Supabase",
    motif: "circuit",
  },
  {
    id: "02",
    slug: "aura-pod",
    domain: "IOT / WEB · 2026",
    badge: "★ 1ST SICHECO UNSRI",
    badgeHighlight: true,
    title: "AURA POD",
    desc1: "Microalgae photobioreactor with live",
    desc2: "IoT telemetry, Blynk & Gemini AI.",
    stack: "ESP32 · React · TypeScript · Blynk Cloud",
    motif: "telemetry",
  },
  {
    id: "03",
    slug: "website-pvte-himpteka",
    domain: "WEB · 2026",
    badge: "● LIVE PORTAL",
    badgeHighlight: false,
    title: "PVTE + HIMPTEKA",
    desc1: "Unified academic & student-org web",
    desc2: "portal with Laravel CMS & Vira AI.",
    stack: "React · Laravel 12 · MySQL · GSAP",
    motif: "portal",
  },
  {
    id: "04",
    slug: "iot-egg-incubator-research",
    domain: "IOT · RESEARCH · 2026",
    badge: "FACULTY LAB",
    badgeHighlight: false,
    title: "MQTT Egg Incubator",
    desc1: "Automated bantam egg incubator with",
    desc2: "hysteresis heater & 49TDY turner.",
    stack: "ESP32 · MQTT · DHT22 · LCD I2C",
    motif: "hysteresis",
  },
  {
    id: "05",
    slug: "kala-roastery",
    domain: "WEB · 2026",
    badge: "EDITORIAL APP",
    badgeHighlight: false,
    title: "KALA ROASTERY",
    desc1: "Specialty coffee shop platform with",
    desc2: "QR table ordering & cashier ops.",
    stack: "React 19 · TypeScript · Vite 6 · GSAP",
    motif: "editorial",
  },
  {
    id: "06",
    slug: "nusa-maison",
    domain: "WEB · 2026",
    badge: "STOREFRONT + CMS",
    badgeHighlight: false,
    title: "NUSA MAISON",
    desc1: "Contemporary Nusantara fashion",
    desc2: "storefront & custom atelier CMS.",
    stack: "Next.js 16 · React 19 · Tailwind v4",
    motif: "atelier",
  },
  {
    id: "07",
    slug: "redesign-portal-web-fkip-umri",
    domain: "WEB · 2026",
    badge: "HEADLESS BFF",
    badgeHighlight: false,
    title: "FKIP UMRI Redesign",
    desc1: "Modern headless frontend redesign",
    desc2: "for FKIP UMRI with MapLibre GL.",
    stack: "Next.js 16 · TypeScript · Lenis · MapLibre",
    motif: "mapgrid",
  },
  {
    id: "08",
    slug: "air-quality-monitoring",
    domain: "IOT · 2026",
    badge: "SENSOR NODE",
    badgeHighlight: false,
    title: "Air Quality Monitor",
    desc1: "Real-time air quality, temp & humid",
    desc2: "station with OLED & Blynk alerts.",
    stack: "ESP32 · MQ135 · DHT11 · OLED · Blynk",
    motif: "bars",
  },
  {
    id: "09",
    slug: "smart-home-iot",
    domain: "IOT · 2026",
    badge: "AUTOMATION",
    badgeHighlight: false,
    title: "Smart Home IoT",
    desc1: "ESP32 connected appliance control",
    desc2: "via relay switching & mobile app.",
    stack: "ESP32 · Relay Module · Mobile Control",
    motif: "relay",
  },
];

function renderCardMotif(motif, id, t) {
  const bg = `<rect x="18" y="36" width="274" height="44" rx="1" fill="${t.surface}" stroke="${t.ruleSoft}" stroke-width="1"/>`;
  switch (motif) {
    case "circuit":
      return {
        defs: "",
        css: `
          .pcb-flow { stroke-dasharray: 5 6; animation: pcbf 2.2s linear infinite; }
          .pcb-node { animation: pcbo 2.2s ease-in-out infinite; }
          @keyframes pcbf { from { stroke-dashoffset: 22; } to { stroke-dashoffset: 0; } }
          @keyframes pcbo { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }`,
        svg: `${bg}
          <g stroke="${t.rule}" stroke-width="1.2" fill="none">
            <path d="M32 58 L76 58 L88 48 L128 48"/>
            <path d="M180 58 L224 58 L236 68 L276 68"/>
            <path d="M128 68 L180 68"/>
          </g>
          <g stroke="${t.accent}" stroke-width="1.3" fill="none" class="pcb-flow">
            <path d="M32 58 L76 58 L88 48 L128 48"/>
            <path d="M180 58 L224 58 L236 68 L276 68"/>
          </g>
          <rect x="128" y="43" width="52" height="30" rx="1" fill="${t.bg}" stroke="${t.accent}" stroke-width="1.3"/>
          <text x="154" y="61" text-anchor="middle" font-family="${FONTS.mono}" font-size="8.5" font-weight="700" fill="${t.accent}">MCU</text>
          <circle cx="32" cy="58" r="2.8" fill="${t.accent}" class="pcb-node"/>
          <circle cx="276" cy="68" r="2.8" fill="${t.accent}" class="pcb-node"/>
          <circle cx="76" cy="58" r="2" fill="${t.subtle}"/>
          <circle cx="224" cy="58" r="2" fill="${t.subtle}"/>`,
      };
    case "telemetry": {
      const wave = buildOscilloscopePath({
        x0: 0,
        yMid: 58,
        width: 516,
        amp: 13,
        phase: 0.4,
        cycles: 6,
        samples: 112,
        mode: "sine",
      });
      return {
        defs: `<clipPath id="card-clip-${id}-${t.mode}"><rect x="19" y="37" width="272" height="42"/></clipPath>`,
        css: `
          .tel-wave { animation: telw 4.6s linear infinite; }
          .tel-dot { animation: teld 2s ease-in-out infinite; }
          @keyframes telw { from { transform: translateX(0px); } to { transform: translateX(-86px); } }
          @keyframes teld { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`,
        svg: `${bg}
          <line x1="18" y1="58" x2="292" y2="58" stroke="${t.ruleSoft}" stroke-dasharray="2 4"/>
          <g clip-path="url(#card-clip-${id}-${t.mode})">
            <g transform="translate(18, 0)">
              <path d="${wave}" fill="none" stroke="${t.accent}" stroke-width="1.7" class="tel-wave"/>
            </g>
          </g>
          <circle cx="155" cy="58" r="2.8" fill="${t.accent}" class="tel-dot"/>
          <text x="282" y="49" text-anchor="end" font-family="${FONTS.mono}" font-size="8" fill="${t.subtle}">CO₂ / O₂</text>`,
      };
    }
    case "portal":
      return {
        defs: `<clipPath id="card-clip-${id}-${t.mode}"><rect x="19" y="37" width="272" height="42"/></clipPath>`,
        css: `
          .prt-pulse { animation: prtp 2.6s ease-in-out infinite; }
          .prt-bar { animation: prtb 3.8s ease-in-out infinite; }
          @keyframes prtp { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
          @keyframes prtb { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.68); } }`,
        svg: `${bg}
          <rect x="30" y="45" width="112" height="26" rx="1" fill="${t.bg}" stroke="${t.rule}"/>
          <rect x="150" y="45" width="130" height="11" rx="1" fill="${t.bg}" stroke="${t.accent}" stroke-width="1.1"/>
          <rect x="150" y="60" width="84" height="11" rx="1" fill="${t.bg}" stroke="${t.rule}"/>
          <rect x="240" y="60" width="40" height="11" rx="1" fill="${t.brand}" class="prt-pulse"/>
          <circle cx="131" cy="58" r="2.6" fill="${t.accent}" class="prt-pulse"/>
          <text x="38" y="61" font-family="${FONTS.mono}" font-size="8" font-weight="700" fill="${t.ink}">PVTE · UMRI</text>`,
      };
    case "hysteresis":
      return {
        defs: "",
        css: `
          .hys-trace { stroke-dasharray: 280; animation: hyst 4.2s ease-in-out infinite; }
          .hys-dot { animation: hysd 2.1s ease-in-out infinite; }
          @keyframes hyst { 0% { stroke-dashoffset: 280; } 55%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -280; } }
          @keyframes hysd { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`,
        svg: `${bg}
          <line x1="28" y1="47" x2="282" y2="47" stroke="${t.rule}" stroke-dasharray="3 3"/>
          <line x1="28" y1="69" x2="282" y2="69" stroke="${t.rule}" stroke-dasharray="3 3"/>
          <path d="M30 68 L72 48 L112 68 L156 48 L198 68 L242 48 L278 60" fill="none" stroke="${t.rule}" stroke-width="1.2" opacity="0.55"/>
          <path d="M30 68 L72 48 L112 68 L156 48 L198 68 L242 48 L278 60" fill="none" stroke="${t.accent}" stroke-width="1.8" stroke-linejoin="round" class="hys-trace"/>
          <circle cx="156" cy="48" r="2.8" fill="${t.accent}" class="hys-dot"/>
          <text x="282" y="44" text-anchor="end" font-family="${FONTS.mono}" font-size="7.5" fill="${t.subtle}">37.8°C</text>`,
      };
    case "editorial":
      return {
        defs: "",
        css: `
          .ed-step { animation: edstep 5.4s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
          @keyframes edstep {
            0%, 26% { transform: translateX(0px); }
            33%, 59% { transform: translateX(74px); }
            66%, 92% { transform: translateX(176px); }
            100% { transform: translateX(0px); }
          }`,
        svg: `${bg}
          <line x1="88" y1="36" x2="88" y2="80" stroke="${t.rule}"/>
          <line x1="196" y1="36" x2="196" y2="80" stroke="${t.rule}"/>
          <text x="30" y="61" font-family="${FONTS.mono}" font-size="8.5" font-weight="700" fill="${t.ink}">MENU</text>
          <text x="102" y="61" font-family="${FONTS.mono}" font-size="8.5" font-weight="700" fill="${t.accent}">QR ORDER</text>
          <text x="210" y="61" font-family="${FONTS.mono}" font-size="8.5" font-weight="700" fill="${t.ink}">POS OPS</text>
          <rect x="68" y="55" width="5" height="5" fill="${t.accent}" class="ed-step"/>`,
      };
    case "atelier":
      return {
        defs: `<clipPath id="card-clip-${id}-${t.mode}"><rect x="19" y="37" width="272" height="42"/></clipPath>`,
        css: `
          .at-scan { animation: atsc 4.8s ease-in-out infinite; }
          @keyframes atsc { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(230px); } }`,
        svg: `${bg}
          <rect x="30" y="44" width="60" height="28" fill="${t.bg}" stroke="${t.rule}"/>
          <rect x="98" y="44" width="60" height="28" fill="${t.bg}" stroke="${t.rule}"/>
          <rect x="166" y="44" width="114" height="28" fill="${t.bg}" stroke="${t.accent}" stroke-width="1.1"/>
          <line x1="36" y1="58" x2="84" y2="58" stroke="${t.subtle}" stroke-width="1"/>
          <line x1="104" y1="58" x2="152" y2="58" stroke="${t.subtle}" stroke-width="1"/>
          <text x="176" y="61" font-family="${FONTS.mono}" font-size="8.5" font-weight="700" fill="${t.ink}">ATELIER CMS</text>
          <g clip-path="url(#card-clip-${id}-${t.mode})">
            <line x1="34" y1="38" x2="34" y2="78" stroke="${t.accent}" stroke-width="1.2" opacity="0.55" class="at-scan"/>
          </g>`,
      };
    case "mapgrid":
      return {
        defs: "",
        css: `
          .gis-ring { transform-box: fill-box; transform-origin: center; animation: gisping 2.8s ease-out infinite; }
          @keyframes gisping { 0% { transform: scale(0.45); opacity: 0.95; } 100% { transform: scale(1.65); opacity: 0; } }`,
        svg: `${bg}
          <g stroke="${t.rule}" stroke-width="1">
            <line x1="68" y1="36" x2="68" y2="80"/>
            <line x1="118" y1="36" x2="118" y2="80"/>
            <line x1="168" y1="36" x2="168" y2="80"/>
            <line x1="218" y1="36" x2="218" y2="80"/>
            <line x1="18" y1="58" x2="292" y2="58"/>
          </g>
          <circle cx="168" cy="58" r="11" fill="none" stroke="${t.accent}" stroke-width="1.3" class="gis-ring"/>
          <circle cx="168" cy="58" r="8" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.45"/>
          <circle cx="168" cy="58" r="3" fill="${t.accent}"/>
          <text x="282" y="52" text-anchor="end" font-family="${FONTS.mono}" font-size="8" fill="${t.muted}">BFF · GIS</text>`,
      };
    case "bars": {
      const heights = [10, 16, 22, 18, 28, 24, 30, 19, 14, 21, 26, 17];
      return {
        defs: "",
        css: `
          .eq-bar { transform-box: fill-box; transform-origin: bottom; animation: eqb 2.8s ease-in-out infinite; }
          @keyframes eqb { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.55); } }`,
        svg: `${bg}
          ${heights
            .map((h, i) => {
              const bx = 30 + i * 20;
              const by = 74 - h;
              const isPeak = h >= 26;
              const delay = (i * 0.22).toFixed(2);
              return `<rect x="${bx}" y="${by}" width="11" height="${h}" rx="1" fill="${isPeak ? t.accent : t.rule}" class="eq-bar" style="animation-delay:${delay}s"/>`;
            })
            .join("")}`,
      };
    }
    case "relay":
      return {
        defs: "",
        css: `
          .rel-pulse { animation: relx 3.2s linear infinite; }
          .rel-dot { animation: reld 1.6s ease-in-out infinite; }
          @keyframes relx { 0% { transform: translateX(0px); opacity: 0; } 12% { opacity: 1; } 88% { opacity: 1; } 100% { transform: translateX(240px); opacity: 0; } }
          @keyframes reld { 0%, 100% { fill: ${t.accent}; } 50% { fill: ${t.ink}; } }`,
        svg: `${bg}
          <path d="M32 58 L98 58 M98 58 L128 46 M132 58 L196 58 M196 58 L226 46 M230 58 L276 58" fill="none" stroke="${t.accent}" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="32" cy="58" r="2.8" fill="${t.accent}" class="rel-pulse"/>
          <circle cx="98" cy="58" r="2.8" fill="${t.ink}" class="rel-dot"/>
          <circle cx="132" cy="58" r="2.8" fill="${t.ink}"/>
          <circle cx="196" cy="58" r="2.8" fill="${t.ink}" class="rel-dot"/>
          <circle cx="230" cy="58" r="2.8" fill="${t.ink}"/>
          <text x="282" y="74" text-anchor="end" font-family="${FONTS.mono}" font-size="8" fill="${t.subtle}">CH1..CH4</text>`,
      };
    default:
      return { defs: "", css: "", svg: bg };
  }
}

function renderProjectCard(p, t) {
  const badgeBg = p.badgeHighlight ? t.brand : t.surface;
  const badgeStroke = p.badgeHighlight ? t.brand : t.rule;
  const badgeText = p.badgeHighlight ? t.onBrand : t.muted;
  const badgeW = Math.max(76, Math.round(p.badge.length * 6.1 + 14));
  const motif = renderCardMotif(p.motif, p.id, t);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 214" width="310" height="214" role="img" aria-label="${esc(p.title)}">
  <defs>
    ${motif.defs}
    <style>
      ${motif.css}
      @media (prefers-reduced-motion: reduce) {
        * { animation: none !important; }
      }
    </style>
  </defs>
  <!-- Sharp Editorial Frame -->
  <rect x="0.5" y="0.5" width="309" height="213" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Top Crimson Accent Tick -->
  <rect x="0" y="0" width="40" height="2.5" fill="${t.brand}"/>

  <!-- Header Meta Row -->
  <text x="18" y="23" font-family="${FONTS.mono}" font-size="10" font-weight="700" fill="${t.accent}">${p.id}</text>
  <text x="36" y="23" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="0.6" fill="${t.subtle}">${esc(p.domain)}</text>

  <!-- Right Status / Award Badge -->
  <rect x="${292 - badgeW}" y="10" width="${badgeW}" height="18" rx="2" fill="${badgeBg}" stroke="${badgeStroke}" stroke-width="1"/>
  <text x="${292 - badgeW / 2}" y="22" text-anchor="middle" font-family="${FONTS.mono}" font-size="8.2" font-weight="700" letter-spacing="0.4" fill="${badgeText}">${esc(p.badge)}</text>

  <!-- Bespoke Animated Schematic / Editorial Motif Band -->
  ${motif.svg}

  <!-- Project Title -->
  <text x="18" y="108" font-family="${FONTS.display}" font-size="18" font-weight="700" letter-spacing="-0.4" fill="${t.ink}">${esc(p.title)}<tspan fill="${t.accent}">.</tspan></text>
  <!-- Top-Right Link Arrow -->
  <path d="M284 96 L291 96 L291 103 M291 96 L283 104" fill="none" stroke="${t.accent}" stroke-width="1.5" stroke-linecap="square"/>

  <!-- 2-Line Description -->
  <text x="18" y="131" font-family="${FONTS.sans}" font-size="12" fill="${t.muted}">${esc(p.desc1)}</text>
  <text x="18" y="148" font-family="${FONTS.sans}" font-size="12" fill="${t.muted}">${esc(p.desc2)}</text>

  <!-- Stack Footer Strip -->
  <line x1="18" y1="171" x2="292" y2="171" stroke="${t.ruleSoft}" stroke-width="1"/>
  <rect x="18" y="187" width="4.5" height="4.5" fill="${t.accent}"/>
  <text x="29" y="193" font-family="${FONTS.mono}" font-size="9.5" font-weight="500" fill="${t.inkSoft}">${esc(p.stack)}</text>
</svg>`;
}

/* ============================================================================
 * 7. FOOTER OSCILLOSCOPE SIGNATURE (960 × 90, continuously flowing dual wave)
 * ========================================================================== */
function renderFooter(t) {
  const wave = buildOscilloscopePath({
    x0: 0,
    yMid: 45,
    width: 840,
    amp: 16,
    phase: 0.2,
    cycles: 9,
    samples: 160,
    mode: "sine",
  });
  const ghost = buildOscilloscopePath({
    x0: 0,
    yMid: 45,
    width: 840,
    amp: 13,
    phase: 0.9,
    cycles: 9,
    samples: 160,
    mode: "sine",
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 90" width="960" height="90" role="img" aria-label="mhdrhn. — Sense, Compute, Build">
  <defs>
    <clipPath id="ft-clip-${t.mode}">
      <rect x="276" y="12" width="408" height="66"/>
    </clipPath>
    <style>
      .ft-wave { animation: ftw 5.2s linear infinite; }
      .ft-ghost { animation: ftw 7.8s linear infinite; }
      .ft-dot { animation: ftd 2.8s ease-in-out infinite; }
      @keyframes ftw { from { transform: translateX(0px); } to { transform: translateX(-186.6px); } }
      @keyframes ftd { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      @media (prefers-reduced-motion: reduce) {
        .ft-wave, .ft-ghost, .ft-dot { animation: none !important; }
      }
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="959" height="89" rx="2" fill="${t.surface}" stroke="${t.rule}" stroke-width="1"/>
  <rect x="0" y="87" width="960" height="3" fill="${t.brand}"/>

  <!-- Left Brand Signature -->
  <text x="28" y="44" font-family="${FONTS.display}" font-size="27" font-weight="700" letter-spacing="-1" fill="${t.ink}">mhdrhn<tspan fill="${t.brand}" class="ft-dot">.</tspan></text>
  <text x="28" y="65" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="0.8" fill="${t.muted}">MUHAMMAD REHAN · PEKANBARU, ID</text>

  <!-- Center Animated Oscilloscope Trace -->
  <line x1="270" y1="45" x2="690" y2="45" stroke="${t.rule}" stroke-dasharray="2 5"/>
  <g clip-path="url(#ft-clip-${t.mode})">
    <g transform="translate(270, 0)">
      <path d="${ghost}" fill="none" stroke="${t.ghostTrace}" stroke-width="1" opacity="0.45" class="ft-ghost"/>
      <path d="${wave}" fill="none" stroke="${t.accent}" stroke-width="1.8" stroke-linecap="round" class="ft-wave"/>
    </g>
  </g>
  ${crosshair(270, 45, 3, t.accent)}
  ${crosshair(690, 45, 3, t.accent)}

  <!-- Right Coordinates & Loop -->
  <text x="932" y="39" text-anchor="end" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${t.ink}">SENSE · COMPUTE · BUILD</text>
  <text x="932" y="61" text-anchor="end" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="0.8" fill="${t.muted}">0.5066° N · 101.4478° E · mhdrhn.vercel.app</text>
</svg>`;
}

/* ============================================================================
 * BUILD ALL STATIC SVGS
 * ========================================================================== */
function main() {
  for (const mode of ["dark", "light"]) {
    const t = THEMES[mode];
    writeSvg(`hero-${mode}.svg`, renderHero(t));
    BUTTONS.forEach((btn, idx) => {
      writeSvg(`btn-${btn.id}-${mode}.svg`, renderButton(btn, idx, t));
    });
    DIVIDERS.forEach((div, idx) => {
      writeSvg(`divider-${div.id}-${mode}.svg`, renderDivider(div, idx, t));
    });
    writeSvg(`marquee-1-${mode}.svg`, renderMarquee(MARQUEE_ROW_1, "left", "WEB & CODE", "row1", t));
    writeSvg(`marquee-2-${mode}.svg`, renderMarquee(MARQUEE_ROW_2, "right", "IOT & TOOLS", "row2", t));
    writeSvg(`pillars-${mode}.svg`, renderPillars(t));
    for (const p of PROJECTS) {
      writeSvg(`project-${p.id}-${mode}.svg`, renderProjectCard(p, t));
    }
    writeSvg(`footer-${mode}.svg`, renderFooter(t));
  }
  console.log("Generated animated static Redline Field Notes SVGs in assets/");
}

main();
