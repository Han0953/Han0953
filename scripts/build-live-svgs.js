/**
 * Generates live auto-updated dual-theme (dark & light) GitHub telemetry SVGs:
 *   - assets/activity-{dark,light}.svg  (Latest coding signal / commit)
 *   - assets/heatmap-{dark,light}.svg   (365-day Redline contribution heatmap)
 *   - assets/stats-{dark,light}.svg     (KPI telemetry, top languages & 12-month cadence)
 *
 * Uses GitHub GraphQL API when GITHUB_TOKEN is available (GitHub Actions),
 * with automatic fallback to public endpoints for local builds.
 */

const fs = require("fs");
const path = require("path");
const { THEMES, FONTS, esc, truncate, cornerBrackets, crosshair } = require("./themes");

const USERNAME = process.env.GITHUB_USER || "Han0953";
const TOKEN = process.env.GITHUB_TOKEN || "";
const ASSETS_DIR = path.join(__dirname, "..", "assets");
fs.mkdirSync(ASSETS_DIR, { recursive: true });

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function writeSvg(filename, svg) {
  fs.writeFileSync(path.join(ASSETS_DIR, filename), svg.trim() + "\n", "utf8");
}

function authHeaders(extra = {}) {
  const headers = {
    "User-Agent": "Han0953-Redline-Profile-Builder",
    Accept: "application/vnd.github+json",
    ...extra,
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  return headers;
}

async function fetchJson(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

function mapLevel(count, maxCount) {
  if (count <= 0) return 0;
  if (maxCount <= 4) return Math.min(4, count);
  const ratio = count / maxCount;
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.45) return 2;
  if (ratio <= 0.72) return 3;
  return 4;
}

function computeStreaks(days) {
  let longest = 0;
  let running = 0;
  let busiest = { date: "", count: 0 };

  for (const d of days) {
    if (d.count > busiest.count) {
      busiest = { date: d.date, count: d.count };
    }
    if (d.count > 0) {
      running++;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Current streak: walk backwards from last day; allow today to be 0 if yesterday > 0
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) idx--;
  while (idx >= 0 && days[idx].count > 0) {
    current++;
    idx--;
  }

  return { current, longest, busiest };
}

function buildMonthlySeries(days) {
  const buckets = new Map();
  for (const d of days) {
    const key = d.date.slice(0, 7); // YYYY-MM
    buckets.set(key, (buckets.get(key) || 0) + d.count);
  }
  const entries = [...buckets.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12);

  return entries.map(([ym, count]) => {
    const monthIdx = Number(ym.slice(5, 7)) - 1;
    return { key: ym, label: MONTHS[monthIdx] || ym, count };
  });
}

function relativeTime(isoString) {
  if (!isoString) return "recently";
  const diffMs = Date.now() - new Date(isoString).getTime();
  if (Number.isNaN(diffMs) || diffMs < 0) return "just now";
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

async function fetchLatestActivity() {
  try {
    const events = await fetchJson(
      `https://api.github.com/users/${USERNAME}/events/public?per_page=25`,
      { headers: authHeaders() }
    );
    const pushEvents = events.filter((e) => e.type === "PushEvent");
    // Prefer real coding repo pushes over automated profile-card bot commits
    const preferred =
      pushEvents.find((e) => {
        const repoName = e.repo?.name || "";
        const msg = e.payload?.commits?.[0]?.message || "";
        const isBotCommit =
          repoName.toLowerCase() === `${USERNAME}/${USERNAME}`.toLowerCase() &&
          /chore: update profile cards|update snake/i.test(msg);
        return !isBotCommit;
      }) || pushEvents[0];

    if (preferred) {
      const repoFull = preferred.repo?.name || `${USERNAME}/${USERNAME}`;
      const repoShort = repoFull.includes("/") ? repoFull.split("/")[1] : repoFull;
      const commits = preferred.payload?.commits || [];
      let message = commits.length > 0 ? commits[commits.length - 1].message.split("\n")[0] : "";

      // Public PushEvents sometimes omit payload.commits; fetch latest commit message from repo
      if (!message) {
        try {
          const repoCommits = await fetchJson(
            `https://api.github.com/repos/${repoFull}/commits?per_page=1`,
            { headers: authHeaders() }
          );
          if (Array.isArray(repoCommits) && repoCommits[0]?.commit?.message) {
            message = repoCommits[0].commit.message.split("\n")[0];
          }
        } catch {
          // ignore
        }
      }

      return {
        repo: repoShort,
        repoFull,
        message: message || `Pushed to ${preferred.payload?.ref?.replace("refs/heads/", "") || "main"}`,
        branch: (preferred.payload?.ref || "refs/heads/main").replace("refs/heads/", ""),
        createdAt: preferred.created_at,
      };
    }
  } catch (err) {
    console.warn("Events fetch warning:", err.message);
  }

  // Fallback to most recently pushed non-fork repo
  try {
    const repos = await fetchJson(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=10`,
      { headers: authHeaders() }
    );
    const target = repos.find((r) => !r.fork && r.name.toLowerCase() !== USERNAME.toLowerCase()) || repos[0];
    if (target) {
      let message = target.description || "Updated repository";
      try {
        const commits = await fetchJson(
          `https://api.github.com/repos/${target.full_name}/commits?per_page=1`,
          { headers: authHeaders() }
        );
        if (Array.isArray(commits) && commits[0]?.commit?.message) {
          message = commits[0].commit.message.split("\n")[0];
        }
      } catch {
        // ignore
      }
      return {
        repo: target.name,
        repoFull: target.full_name,
        message,
        branch: target.default_branch || "main",
        createdAt: target.pushed_at,
      };
    }
  } catch (err) {
    console.warn("Fallback repo activity warning:", err.message);
  }

  return {
    repo: "Han0953",
    repoFull: `${USERNAME}/${USERNAME}`,
    message: "Building electronics, IoT & web systems",
    branch: "main",
    createdAt: new Date().toISOString(),
  };
}

async function fetchViaGraphQL() {
  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
          totalCount
          nodes {
            name
            languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node { name }
              }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                weekday
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetchJson("https://api.github.com/graphql", {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  });

  if (res.errors) {
    throw new Error(res.errors.map((e) => e.message).join("; "));
  }

  const user = res.data.user;
  const cal = user.contributionsCollection.contributionCalendar;
  const flatDays = cal.weeks.flatMap((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      weekday: d.weekday,
    }))
  );
  const maxCount = Math.max(1, ...flatDays.map((d) => d.count));
  const weeks = cal.weeks.map((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      weekday: d.weekday,
      level: mapLevel(d.contributionCount, maxCount),
    }))
  );

  // Aggregate language bytes across public non-fork repos
  const langBytes = new Map();
  for (const repo of user.repositories.nodes) {
    for (const edge of repo.languages.edges) {
      langBytes.set(edge.node.name, (langBytes.get(edge.node.name) || 0) + edge.size);
    }
  }
  const totalBytes = [...langBytes.values()].reduce((a, b) => a + b, 0) || 1;
  const topLanguages = [...langBytes.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, size]) => ({ name, pct: (size / totalBytes) * 100 }));

  return {
    totalContributions: cal.totalContributions,
    publicRepos: user.repositories.totalCount,
    days: flatDays,
    weeks,
    topLanguages,
  };
}

async function fetchViaPublicFallback() {
  const [contribJson, userJson, reposJson] = await Promise.all([
    fetchJson(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`),
    fetchJson(`https://api.github.com/users/${USERNAME}`, { headers: authHeaders() }),
    fetchJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, {
      headers: authHeaders(),
    }),
  ]);

  const rawDays = contribJson.contributions || [];
  const days = rawDays.map((d) => ({
    date: d.date,
    count: d.count,
    level: d.level,
    weekday: new Date(`${d.date}T00:00:00Z`).getUTCDay(),
  }));

  // Group into Sunday-started weeks (52-53 columns)
  const weeks = [];
  let currentWeek = [];
  for (const d of days) {
    if (d.weekday === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(d);
  }
  if (currentWeek.length > 0) weeks.push(currentWeek);

  // Aggregate languages from non-fork repos (fallback by repo count if language bytes aren't fetched)
  const ownRepos = reposJson.filter((r) => !r.fork);
  const langCounts = new Map();
  for (const r of ownRepos) {
    if (r.language) {
      langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
    }
  }
  const totalLang = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1;
  const topLanguages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, pct: (count / totalLang) * 100 }));

  return {
    totalContributions:
      contribJson.total?.lastYear ?? days.reduce((sum, d) => sum + d.count, 0),
    publicRepos: userJson.public_repos ?? ownRepos.length,
    days,
    weeks,
    topLanguages,
  };
}

/* ============================================================================
 * SVG 1: LATEST SIGNAL / LIVE ACTIVITY STRIP (960 × 70)
 * ========================================================================== */
function renderActivity(activity, updatedLabel, t) {
  const repoLabel = truncate(activity.repo, 26);
  const msgLabel = truncate(activity.message, 58);
  const rel = relativeTime(activity.createdAt);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 70" width="960" height="70" role="img" aria-label="Latest GitHub Signal: ${esc(repoLabel)}">
  <defs>
    <style>
      .sig-pulse { animation: sig-op 2.2s ease-in-out infinite; }
      .sig-ring { transform-box: fill-box; transform-origin: center; animation: sig-exp 2.2s ease-out infinite; }
      @keyframes sig-op { 0%, 100% { opacity: 1; } 50% { opacity: 0.28; } }
      @keyframes sig-exp { 0% { transform: scale(1); opacity: 0.78; } 100% { transform: scale(2.8); opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .sig-pulse, .sig-ring { animation: none !important; } }
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="959" height="69" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <rect x="0" y="0" width="3.5" height="70" fill="${t.brand}"/>

  <!-- Left Status Module -->
  <rect x="3.5" y="1" width="166" height="68" fill="${t.surface}"/>
  <line x1="170" y1="0" x2="170" y2="70" stroke="${t.rule}" stroke-width="1"/>
  <circle cx="22" cy="26" r="3.8" fill="none" stroke="${t.accent}" stroke-width="1.2" class="sig-ring"/>
  <circle cx="22" cy="26" r="3.8" fill="${t.accent}" class="sig-pulse"/>
  <text x="34" y="30" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" letter-spacing="1.1" fill="${t.ink}">LATEST SIGNAL</text>
  <text x="22" y="49" font-family="${FONTS.mono}" font-size="9.5" fill="${t.muted}">SYNCED · ${esc(updatedLabel)}</text>

  <!-- Commit Details -->
  <text x="190" y="29" font-family="${FONTS.mono}" font-size="11" font-weight="700" fill="${t.accent}">${esc(repoLabel)}</text>
  <text x="${198 + repoLabel.length * 6.8}" y="29" font-family="${FONTS.mono}" font-size="10" fill="${t.subtle}">[${esc(truncate(activity.branch, 14))}]</text>
  <text x="190" y="50" font-family="${FONTS.sans}" font-size="13" font-weight="500" fill="${t.inkSoft}">${esc(msgLabel)}</text>

  <!-- Right Timestamp Badge -->
  <rect x="852" y="21" width="88" height="28" rx="2" fill="${t.surface}" stroke="${t.rule}" stroke-width="1"/>
  <text x="896" y="39" text-anchor="middle" font-family="${FONTS.mono}" font-size="10.5" font-weight="600" fill="${t.ink}">${esc(rel)}</text>
</svg>`;
}

/* ============================================================================
 * SVG 2: 365-DAY REDLINE CONTRIBUTION HEATMAP (960 × 204)
 * ========================================================================== */
function renderHeatmap(data, streaks, t) {
  const weeks = data.weeks.slice(-53);
  const cell = 13.5;
  const gap = 3;
  const step = cell + gap; // 16.5
  const gridW = weeks.length * step - gap;
  const originX = Math.round((960 - gridW) / 2) + 12;
  const originY = 66;

  // Month labels above first week containing a new month (avoid crowded col 0 + col 1)
  const monthLabels = [];
  let prevMonth = -1;
  weeks.forEach((week, col) => {
    const first = week[0];
    if (!first) return;
    const m = Number(first.date.slice(5, 7)) - 1;
    if (m !== prevMonth) {
      if (monthLabels.length > 0 && originX + col * step - monthLabels[monthLabels.length - 1].x < 34) {
        monthLabels.pop();
      }
      monthLabels.push({ x: originX + col * step, label: MONTHS[m] });
      prevMonth = m;
    }
  });

  const cellsSvg = [];
  weeks.forEach((week, col) => {
    week.forEach((day) => {
      const cx = originX + col * step;
      const cy = originY + day.weekday * step;
      const lvl = Math.max(0, Math.min(4, day.level ?? 0));
      const fill = t.heat[lvl];
      const peakAttr =
        lvl === 4
          ? ` class="hm-peak" style="animation-delay:${(((col + day.weekday) % 8) * 0.35).toFixed(2)}s"`
          : "";
      cellsSvg.push(
        `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${cell}" height="${cell}" rx="1.5" fill="${fill}"${peakAttr}><title>${esc(day.date)}: ${day.count} contributions</title></rect>`
      );
    });
  });

  const dayLabels = [
    { row: 1, text: "MON" },
    { row: 3, text: "WED" },
    { row: 5, text: "FRI" },
  ];

  const peakText = streaks.busiest.date
    ? `PEAK: ${streaks.busiest.count} ON ${streaks.busiest.date}`
    : "365-DAY LOG";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 204" width="960" height="204" role="img" aria-label="GitHub 365-Day Redline Contribution Heatmap">
  <defs>
    <style>
      .hm-peak { animation: hmp 3.2s ease-in-out infinite; }
      .hm-dot { animation: hmd 2.4s ease-in-out infinite; }
      @keyframes hmp { 0%, 100% { opacity: 1; } 50% { opacity: 0.62; } }
      @keyframes hmd { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      @media (prefers-reduced-motion: reduce) { .hm-peak, .hm-dot { animation: none !important; } }
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="959" height="203" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  ${cornerBrackets(8, 8, 944, 188, 10, t.accent, 1.4)}

  <!-- Header Row -->
  <text x="26" y="30" font-family="${FONTS.mono}" font-size="11" font-weight="700" letter-spacing="1.2" fill="${t.ink}">CONTRIBUTION CADENCE · 365 DAYS</text>
  <rect x="264" y="21" width="5" height="5" fill="${t.accent}" class="hm-dot"/>
  <text x="276" y="30" font-family="${FONTS.mono}" font-size="10.5" font-weight="600" fill="${t.accent}">${data.totalContributions.toLocaleString("en-US")} CONTRIBUTIONS</text>
  <text x="934" y="30" text-anchor="end" font-family="${FONTS.mono}" font-size="9.5" letter-spacing="0.8" fill="${t.muted}">${esc(peakText)}</text>
  <line x1="26" y1="41" x2="934" y2="41" stroke="${t.ruleSoft}" stroke-width="1"/>

  <!-- Month Headers -->
  <g font-family="${FONTS.mono}" font-size="9" fill="${t.subtle}">
    ${monthLabels.map((m) => `<text x="${m.x.toFixed(1)}" y="58">${m.label.toUpperCase()}</text>`).join("\n    ")}
  </g>

  <!-- Weekday Labels -->
  <g font-family="${FONTS.mono}" font-size="8.5" fill="${t.subtle}">
    ${dayLabels
      .map(
        (d) =>
          `<text x="${originX - 8}" y="${(originY + d.row * step + 10).toFixed(1)}" text-anchor="end">${d.text}</text>`
      )
      .join("\n    ")}
  </g>

  <!-- Heatmap Grid -->
  <g>
    ${cellsSvg.join("\n    ")}
  </g>

  <!-- Bottom Legend -->
  <g transform="translate(26, 190)" font-family="${FONTS.mono}" font-size="9" fill="${t.subtle}">
    <text x="0" y="0">@${esc(USERNAME)} · GITHUB CONTRIBUTION MATRIX</text>
    <g transform="translate(752, -9)">
      <text x="0" y="9" fill="${t.subtle}">LESS</text>
      ${t.heat
        .map(
          (col, i) =>
            `<rect x="${34 + i * 16}" y="0" width="11" height="11" rx="1.5" fill="${col}"/>`
        )
        .join("")}
      <text x="118" y="9" fill="${t.subtle}">MORE</text>
    </g>
  </g>
</svg>`;
}

/* ============================================================================
 * SVG 3: ENGINEERING TELEMETRY & 12-MONTH COMMIT CADENCE (960 × 230)
 * ========================================================================== */
function renderStats(data, streaks, monthly, t) {
  const kpis = [
    { label: "CONTRIBUTIONS (1Y)", value: data.totalContributions.toLocaleString("en-US"), accent: true },
    { label: "CURRENT STREAK", value: `${streaks.current}d`, accent: false },
    { label: "LONGEST STREAK", value: `${streaks.longest}d`, accent: false },
    { label: "PUBLIC REPOS", value: String(data.publicRepos), accent: false },
  ];

  // Top languages bar (width 392)
  const langs = data.topLanguages.length
    ? data.topLanguages
    : [
        { name: "C++", pct: 45 },
        { name: "TypeScript", pct: 30 },
        { name: "HTML", pct: 15 },
        { name: "Dart", pct: 10 },
      ];
  const barTotalW = 392;
  let barCursor = 0;
  const langSegments = langs.map((lang, i) => {
    const w = i === langs.length - 1 ? Math.max(4, barTotalW - barCursor) : Math.max(4, (lang.pct / 100) * barTotalW);
    const seg = { ...lang, x: barCursor, w, color: t.langPalette[i % t.langPalette.length] };
    barCursor += w;
    return seg;
  });

  // 12-month chart coordinates (Right half: x=470..932, y=62..182)
  const chartX = 480;
  const chartY = 60;
  const chartW = 446;
  const chartH = 118;
  const maxM = Math.max(10, ...monthly.map((m) => m.count));
  const stepX = monthly.length > 1 ? chartW / (monthly.length - 1) : chartW;

  const pts = monthly.map((m, i) => {
    const x = chartX + i * stepX;
    const y = chartY + chartH - (m.count / maxM) * (chartH - 14);
    return { ...m, x, y };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath =
    pts.length > 1
      ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)} ${(chartY + chartH).toFixed(1)} L${pts[0].x.toFixed(1)} ${(chartY + chartH).toFixed(1)} Z`
      : "";

  const peakPt = pts.reduce((best, p) => (p.count > best.count ? p : best), pts[0] || { x: chartX, y: chartY, count: 0, label: "" });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 230" width="960" height="230" role="img" aria-label="GitHub Telemetry Stats and 12-Month Commit Cadence">
  <defs>
    <linearGradient id="cadence-fill-${t.mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="${t.mode === "dark" ? "0.34" : "0.22"}"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.02"/>
    </linearGradient>
    <style>
      .cad-trace { stroke-dasharray: 620; animation: cdraw 5.2s ease-in-out infinite; }
      .cad-ring { transform-box: fill-box; transform-origin: center; animation: cping 2.4s ease-out infinite; }
      @keyframes cdraw { 0% { stroke-dashoffset: 620; } 45%, 88% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -620; } }
      @keyframes cping { 0% { transform: scale(1); opacity: 0.85; } 100% { transform: scale(2.8); opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .cad-trace, .cad-ring { animation: none !important; } }
    </style>
  </defs>

  <rect x="0.5" y="0.5" width="959" height="229" rx="2" fill="${t.bg}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Vertical Split Divider -->
  <line x1="444" y1="0" x2="444" y2="230" stroke="${t.rule}" stroke-width="1"/>

  <!-- LEFT HALF: KPI GRID + LANGUAGES -->
  <text x="24" y="28" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.ink}">ENGINEERING METRICS</text>
  <text x="420" y="28" text-anchor="end" font-family="${FONTS.mono}" font-size="9.5" fill="${t.muted}">LIVE TELEMETRY</text>

  <!-- 2×2 KPI Tiles -->
  ${kpis
    .map((k, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const kx = 24 + col * 202;
      const ky = 42 + row * 56;
      return `
  <g transform="translate(${kx}, ${ky})">
    <rect x="0" y="0" width="192" height="48" rx="2" fill="${t.surface}" stroke="${k.accent ? t.brand : t.rule}" stroke-width="1"/>
    <text x="12" y="16" font-family="${FONTS.mono}" font-size="8.5" letter-spacing="0.9" fill="${t.subtle}">${esc(k.label)}</text>
    <text x="12" y="38" font-family="${FONTS.display}" font-size="21" font-weight="700" fill="${k.accent ? t.accent : t.ink}">${esc(k.value)}</text>
  </g>`;
    })
    .join("")}

  <!-- Top Languages Bar -->
  <g transform="translate(24, 164)">
    <text x="0" y="0" font-family="${FONTS.mono}" font-size="9" font-weight="700" letter-spacing="1" fill="${t.subtle}">PRIMARY LANGUAGES (PUBLIC REPOS)</text>
    <g transform="translate(0, 10)">
      ${langSegments
        .map(
          (s) =>
            `<rect x="${s.x.toFixed(1)}" y="0" width="${Math.max(2, s.w - 1.5).toFixed(1)}" height="8" rx="1" fill="${s.color}"/>`
        )
        .join("")}
    </g>
    <g transform="translate(0, 35)" font-family="${FONTS.mono}" font-size="9.5">
      ${(() => {
        let lx = 0;
        const out = [];
        for (const s of langSegments.slice(0, 4)) {
          const label = truncate(s.name, 12);
          const pctStr = `${Math.round(s.pct)}%`;
          const itemW = 10 + (label.length + pctStr.length + 1) * 5.9 + 14;
          if (lx + itemW > 406 && out.length >= 3) break;
          out.push(
            `<rect x="${lx.toFixed(1)}" y="-7" width="6" height="6" fill="${s.color}"/>` +
              `<text x="${(lx + 10).toFixed(1)}" y="-1" fill="${t.inkSoft}">${esc(label)} <tspan fill="${t.muted}">${pctStr}</tspan></text>`
          );
          lx += itemW;
        }
        return out.join("\n      ");
      })()}
    </g>
  </g>

  <!-- RIGHT HALF: 12-MONTH COMMIT CADENCE CHART -->
  <text x="468" y="28" font-family="${FONTS.mono}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.ink}">12-MONTH COMMIT CADENCE</text>
  <text x="934" y="28" text-anchor="end" font-family="${FONTS.mono}" font-size="9.5" font-weight="600" fill="${t.accent}">PEAK ${peakPt.count} (${esc(peakPt.label.toUpperCase())})</text>

  <!-- Chart Stage -->
  <rect x="468" y="42" width="466" height="162" rx="2" fill="${t.surface}" stroke="${t.rule}" stroke-width="1"/>
  <!-- Calibrated Horizontal Gridlines -->
  <g stroke="${t.ruleSoft}" stroke-width="1">
    <line x1="468" y1="${chartY + 14}" x2="934" y2="${chartY + 14}" stroke-dasharray="3 4"/>
    <line x1="468" y1="${chartY + 66}" x2="934" y2="${chartY + 66}" stroke-dasharray="3 4"/>
    <line x1="468" y1="${chartY + chartH}" x2="934" y2="${chartY + chartH}" stroke="${t.rule}"/>
  </g>
  <!-- Area & Redline Trace -->
  ${areaPath ? `<path d="${areaPath}" fill="url(#cadence-fill-${t.mode})"/>` : ""}
  ${linePath ? `<path d="${linePath}" fill="none" stroke="${t.accent}" stroke-width="1.4" opacity="0.35" stroke-linejoin="round"/>` : ""}
  ${linePath ? `<path d="${linePath}" fill="none" stroke="${t.accent}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" class="cad-trace"/>` : ""}
  <!-- Peak Sonar Ring -->
  <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="4.2" fill="none" stroke="${t.accent}" stroke-width="1.3" class="cad-ring"/>
  <!-- Data Nodes + Month Labels -->
  ${pts
    .map(
      (p) => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p === peakPt ? 4 : 2.6}" fill="${p === peakPt ? t.brand : t.bg}" stroke="${t.accent}" stroke-width="1.6"/>
    <text x="${p.x.toFixed(1)}" y="196" text-anchor="middle" font-family="${FONTS.mono}" font-size="8.5" fill="${p === peakPt ? t.ink : t.subtle}" font-weight="${p === peakPt ? "700" : "400"}">${p.label.toUpperCase()}</text>`
    )
    .join("")}
  ${crosshair(476, 50, 3, t.accent)}
  ${crosshair(926, 50, 3, t.accent)}
</svg>`;
}

async function main() {
  let data;
  if (TOKEN) {
    try {
      console.log(`Fetching live data for ${USERNAME} via GitHub GraphQL API...`);
      data = await fetchViaGraphQL();
    } catch (err) {
      console.warn("GraphQL failed, falling back to public endpoints:", err.message);
      data = await fetchViaPublicFallback();
    }
  } else {
    console.log(`No GITHUB_TOKEN set; fetching live public data for ${USERNAME}...`);
    data = await fetchViaPublicFallback();
  }

  const activity = await fetchLatestActivity();
  const streaks = computeStreaks(data.days);
  const monthly = buildMonthlySeries(data.days);
  const nowUtc = new Date();
  const updatedLabel = `${MONTHS[nowUtc.getUTCMonth()].toUpperCase()} ${String(nowUtc.getUTCDate()).padStart(2, "0")} UTC`;

  for (const mode of ["dark", "light"]) {
    const t = THEMES[mode];
    writeSvg(`activity-${mode}.svg`, renderActivity(activity, updatedLabel, t));
    writeSvg(`heatmap-${mode}.svg`, renderHeatmap(data, streaks, t));
    writeSvg(`stats-${mode}.svg`, renderStats(data, streaks, monthly, t));
  }

  console.log(
    `Generated live telemetry SVGs: ${data.totalContributions} contributions, current streak ${streaks.current}d, longest ${streaks.longest}d, latest repo ${activity.repo}`
  );
}

main().catch((err) => {
  console.error("Failed to generate live telemetry SVGs:", err);
  process.exit(1);
});
