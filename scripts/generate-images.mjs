/**
 * Generates the placeholder product, category and site illustrations (lavender theme).
 * Run with: node scripts/generate-images.mjs
 *
 * These are stand-ins until real product photography is available — drop real photos into
 * public/images/... with the same file names (or update the paths in src/data) to replace them.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

/* ---------- palette ---------- */
const INK = "#2B1D42";
const C = {
  lav50: "#F7F2FD",
  lav100: "#EEE5FA",
  lav200: "#DDCDF5",
  lav300: "#C6ACEB",
  lav400: "#A887DC",
  lav500: "#8A66C7",
  plum: "#5B3F8C",
  gold: "#E0AE4A",
  rose: "#E57FA6",
  pink: "#F6BDD1",
  red: "#D9526B",
  teal: "#6CC3C6",
  sky: "#9CC3EE",
  cream: "#FFF4E2",
  brown: "#8B5A3C",
  choco: "#5C3420",
  green: "#6FAF7E",
  orange: "#EF9A4A",
  white: "#FFFFFF",
};
const S = `stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- deterministic randomness ---------- */
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function hash(str) {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

/* ---------- primitives ---------- */
function flakes(x, y, w, h, n, seed = 7, color = C.gold) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    out += `<circle cx="${(x + r() * w).toFixed(1)}" cy="${(y + r() * h).toFixed(1)}" r="${(0.8 + r() * 1.8).toFixed(1)}" fill="${color}" opacity="${(0.6 + r() * 0.4).toFixed(2)}"/>`;
  }
  return out;
}
function flower(cx, cy, r, color, center = C.gold, petals = 5) {
  let out = "";
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    out += `<circle cx="${(cx + Math.cos(a) * r * 0.62).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.62).toFixed(1)}" r="${(r * 0.48).toFixed(1)}" fill="${color}" ${S}/>`;
  }
  return out + `<circle cx="${cx}" cy="${cy}" r="${(r * 0.32).toFixed(1)}" fill="${center}" ${S}/>`;
}
function rose(cx, cy, r, color) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" ${S}/>
  <path d="M${cx - r * 0.55} ${cy + r * 0.1} q${r * 0.55} ${r * 0.75} ${r * 1.1} 0" fill="none" ${S}/>
  <path d="M${cx - r * 0.3} ${cy - r * 0.05} q${r * 0.3} -${r * 0.55} ${r * 0.6} 0 q-${r * 0.1} ${r * 0.4} -${r * 0.45} ${r * 0.2}" fill="none" ${S}/>`;
}
function leaf(x, y, angle, len = 22, color = C.green) {
  return `<path transform="rotate(${angle} ${x} ${y})" d="M${x} ${y} q${len * 0.5} -${len * 0.45} ${len} 0 q-${len * 0.5} ${len * 0.45} -${len} 0z" fill="${color}" ${S}/>`;
}
function flame(x, y, s = 1) {
  return `<circle cx="${x}" cy="${y - 6 * s}" r="${14 * s}" fill="${C.gold}" opacity="0.25"/>
  <path d="M${x} ${y} c-${6 * s} -${5 * s} -${5 * s} -${12 * s} 0 -${20 * s} c${5 * s} ${8 * s} ${6 * s} ${15 * s} 0 ${20 * s}z" fill="${C.gold}" ${S}/>`;
}
function wick(x, y1, y2) {
  return `<path d="M${x} ${y1} V${y2}" ${S} fill="none"/>`;
}
function shine(d) {
  return `<path d="${d}" fill="${C.white}" opacity="0.4"/>`;
}
function teddyFace(cx, cy, r, color = "#C99169") {
  return `<circle cx="${cx - r * 0.8}" cy="${cy - r * 0.75}" r="${r * 0.38}" fill="${color}" ${S}/>
  <circle cx="${cx + r * 0.8}" cy="${cy - r * 0.75}" r="${r * 0.38}" fill="${color}" ${S}/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" ${S}/>
  <ellipse cx="${cx}" cy="${cy + r * 0.32}" rx="${r * 0.42}" ry="${r * 0.3}" fill="${C.cream}" ${S}/>
  <circle cx="${cx}" cy="${cy + r * 0.2}" r="${r * 0.1}" fill="${INK}"/>
  <circle cx="${cx - r * 0.38}" cy="${cy - r * 0.2}" r="${r * 0.08}" fill="${INK}"/>
  <circle cx="${cx + r * 0.38}" cy="${cy - r * 0.2}" r="${r * 0.08}" fill="${INK}"/>`;
}
function text(x, y, value, size, fill = C.white, extra = "") {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="600" fill="${fill}" ${extra}>${value}</text>`;
}
function pipeFlower(cx, cy, r, color) {
  let out = "";
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 360;
    out += `<ellipse transform="rotate(${a} ${cx} ${cy})" cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.3}" ry="${r * 0.55}" fill="none" stroke="${color}" stroke-width="3.2" stroke-dasharray="1.2 1.6"/>`;
    out += `<ellipse transform="rotate(${a} ${cx} ${cy})" cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.3}" ry="${r * 0.55}" fill="none" stroke="${color}" stroke-width="2"/>`;
  }
  return out + `<circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="${C.gold}" ${S}/>`;
}

/* ---------- motifs (drawn in a 200×200 box) ---------- */
const motifs = {
  clock: ({ c = C.teal }) => `
    <circle cx="100" cy="100" r="74" fill="${C.gold}" ${S}/>
    <circle cx="100" cy="100" r="68" fill="${c}" ${S}/>
    ${shine("M42 82 Q70 50 120 44 Q90 62 80 80 Q62 92 42 106Z")}
    <path d="M40 120 Q70 105 100 120 T160 118" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.7"/>
    ${flakes(45, 45, 110, 110, 26, 11)}
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      .map((i) => {
        const a = (i / 12) * Math.PI * 2;
        const big = i % 3 === 0;
        return `<circle cx="${(100 + Math.sin(a) * 56).toFixed(1)}" cy="${(100 - Math.cos(a) * 56).toFixed(1)}" r="${big ? 4 : 2}" fill="${big ? C.gold : C.white}" ${big ? S : ""}/>`;
      })
      .join("")}
    <path d="M100 100 V60 M100 100 L128 112" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="5" fill="${INK}"/>`,

  frame: ({ c = C.lav300, inner = "photo" }) => `
    <rect x="30" y="22" width="140" height="160" rx="10" fill="${c}" ${S}/>
    ${flakes(34, 26, 132, 152, 30, 4)}
    ${flower(42, 36, 9, C.pink)}${flower(158, 168, 9, C.white)}${flower(160, 40, 7, C.white)}${flower(40, 166, 7, C.pink)}
    <rect x="52" y="46" width="96" height="112" rx="4" fill="${C.white}" ${S}/>
    ${
      inner === "ganpati"
        ? `<circle cx="100" cy="96" r="34" fill="${C.gold}" opacity="0.45"/>
      <ellipse cx="100" cy="134" rx="24" ry="18" fill="${C.orange}" ${S}/>
      <ellipse cx="80" cy="94" rx="12" ry="16" fill="${C.orange}" ${S}/>
      <ellipse cx="120" cy="94" rx="12" ry="16" fill="${C.orange}" ${S}/>
      <ellipse cx="100" cy="96" rx="16" ry="19" fill="${C.orange}" ${S}/>
      <path d="M100 108 C101 124 88 128 94 140" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M100 108 C101 124 88 128 94 140" fill="none" stroke="${C.orange}" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M88 79 L100 60 L112 79Z" fill="${C.gold}" ${S}/>
      <circle cx="94" cy="94" r="1.8" fill="${INK}"/><circle cx="106" cy="94" r="1.8" fill="${INK}"/>
      <path d="M96 84 h8" stroke="${C.red}" stroke-width="2.4" stroke-linecap="round"/>`
        : `<rect x="58" y="52" width="84" height="80" fill="${C.lav100}"/>
      <circle cx="122" cy="72" r="10" fill="${C.gold}" ${S}/>
      <path d="M58 132 L84 96 L102 116 L116 102 L142 132Z" fill="${C.lav400}" ${S}/>
      <path d="M58 132 h84" ${S}/>
      <path d="M86 146 h28" stroke="${C.lav300}" stroke-width="3" stroke-linecap="round"/>`
    }`,

  stand: ({ c = C.lav300 }) => `
    <path d="M30 164 H170 V178 H30Z" fill="${c}" ${S}/>
    <path d="M68 28 H140 L152 160 H56Z" fill="${c}" ${S}/>
    ${shine("M74 34 H92 L80 150 H64Z")}
    ${flakes(60, 32, 90, 125, 26, 21)}
    ${flower(118, 70, 10, C.white)}${flower(96, 112, 8, C.pink)}${leaf(110, 132, -30)}
    <path d="M50 150 H158 V164 H50Z" fill="${C.white}" opacity="0.7" ${S}/>`,

  varmala: () => `
    <circle cx="100" cy="100" r="78" fill="${C.gold}" ${S}/>
    <circle cx="100" cy="100" r="72" fill="${C.lav50}" ${S}/>
    ${leaf(60, 70, -30)}${leaf(132, 132, 150)}${leaf(130, 62, 20)}${leaf(66, 138, 200)}
    ${rose(100, 100, 18, C.red)}${rose(70, 96, 12, C.red)}${rose(130, 104, 12, C.red)}
    ${flower(100, 64, 14, C.orange, C.gold, 8)}${flower(100, 138, 14, C.orange, C.gold, 8)}
    ${flower(72, 128, 9, C.white)}${flower(128, 72, 9, C.white)}${flower(70, 66, 8, C.pink)}${flower(132, 134, 8, C.pink)}
    ${shine("M44 78 Q60 40 104 32 Q74 52 60 84Z")}
    ${flakes(36, 36, 128, 128, 20, 3)}`,

  keychain: ({ c = C.lav400, kind = "alpha", label = "A" }) => {
    const ring = `<circle cx="100" cy="30" r="16" fill="none" stroke="${C.gold}" stroke-width="4"/><circle cx="100" cy="30" r="16" fill="none" stroke="${INK}" stroke-width="0.8"/>
      <ellipse cx="100" cy="52" rx="4" ry="6" fill="none" stroke="${C.gold}" stroke-width="3"/><ellipse cx="100" cy="64" rx="4" ry="6" fill="none" stroke="${C.gold}" stroke-width="3"/>`;
    if (kind === "name")
      return `${ring}<ellipse cx="100" cy="126" rx="58" ry="50" fill="${c}" ${S}/>${shine("M54 112 Q66 82 98 78 Q74 94 66 118Z")}${flakes(50, 80, 100, 90, 22, 9)}
        ${text(100, 122, label, 22)}${flower(100, 150, 7, C.white)}`;
    const tile = `<rect x="52" y="72" width="96" height="108" rx="20" fill="${kind === "coffee" ? C.cream : c}" opacity="${kind === "coffee" ? 0.9 : 1}" ${S}/>${shine("M60 82 h22 l-14 80 h-10z")}`;
    if (kind === "coffee") {
      const r = rng(5);
      let beans = "";
      for (let i = 0; i < 9; i++) {
        const x = 70 + (i % 3) * 30 + r() * 6;
        const y = 98 + Math.floor(i / 3) * 28 + r() * 6;
        const a = r() * 180;
        beans += `<g transform="rotate(${a.toFixed(0)} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="${C.choco}" ${S}/><path d="M${x - 9} ${y} q9 -4 18 0" fill="none" stroke="${C.cream}" stroke-width="1.4"/></g>`;
      }
      return ring + tile + beans;
    }
    if (kind === "teddy") return ring + tile + flakes(56, 76, 88, 100, 16, 13) + teddyFace(100, 130, 26);
    return ring + tile + flakes(56, 76, 88, 100, 22, 15) + text(100, 156, label, 76, C.white, `stroke="${INK}" stroke-width="1.4"`);
  },

  dogtag: ({ c = C.sky, label = "MILO" }) => `
    <path d="M100 26 v26" stroke="${C.gold}" stroke-width="3"/>
    <circle cx="100" cy="24" r="10" fill="none" stroke="${C.gold}" stroke-width="3"/>
    <path d="M100 50 L150 80 V140 Q150 180 100 182 Q50 180 50 140 V80Z" fill="${c}" ${S}/>
    <circle cx="100" cy="66" r="5" fill="${C.lav50}" ${S}/>
    ${shine("M58 86 L84 70 L70 150 Q58 140 58 120Z")}
    ${flakes(56, 80, 90, 95, 16, 17, C.white)}
    <ellipse cx="100" cy="128" rx="14" ry="11" fill="${INK}"/>
    <circle cx="84" cy="110" r="5" fill="${INK}"/><circle cx="95" cy="102" r="5" fill="${INK}"/><circle cx="106" cy="102" r="5" fill="${INK}"/><circle cx="117" cy="110" r="5" fill="${INK}"/>
    ${text(100, 164, label, 16, INK)}`,

  tissue: ({ c = C.lav300 }) => `
    <path d="M85 88 C76 58 98 46 104 66 C110 40 136 54 118 88Z" fill="${C.white}" ${S}/>
    <rect x="32" y="84" width="136" height="88" rx="8" fill="${c}" ${S}/>
    <ellipse cx="100" cy="88" rx="30" ry="6" fill="${C.lav50}" ${S}/>
    ${shine("M40 94 h30 l-16 70 h-14z")}
    ${flakes(36, 96, 128, 72, 26, 23)}
    ${flower(70, 130, 12, C.pink)}${flower(104, 140, 9, C.white)}${flower(136, 124, 12, C.rose)}${leaf(84, 150, 10)}${leaf(120, 150, 160)}`,

  tealight: ({ c = C.lav400 }) => `
    <ellipse cx="100" cy="176" rx="60" ry="8" fill="${INK}" opacity="0.12"/>
    <path d="M48 100 H152 L140 172 H60Z" fill="${c}" opacity="0.85" ${S}/>
    ${shine("M56 106 h18 l-8 60 h-10z")}
    ${flakes(54, 104, 92, 64, 24, 31)}
    ${flower(78, 140, 9, C.white)}${flower(122, 132, 9, C.pink)}
    <ellipse cx="100" cy="100" rx="52" ry="10" fill="${C.lav100}" ${S}/>
    <ellipse cx="100" cy="98" rx="22" ry="5" fill="${C.cream}" ${S}/>
    ${wick(100, 98, 90)}${flame(100, 90, 1.2)}`,

  earrings: ({ c = C.lav300 }) =>
    [70, 130]
      .map(
        (x, i) => `
    <path d="M${x} 34 q0 -14 12 -14 q12 0 12 14" fill="none" stroke="${C.gold}" stroke-width="3"/>
    <circle cx="${x}" cy="40" r="4" fill="${C.gold}" ${S}/>
    <path d="M${x} 50 C${x - 30} 100 ${x - 30} 150 ${x} 160 C${x + 30} 150 ${x + 30} 100 ${x} 50Z" fill="${c}" ${S}/>
    ${shine(`M${x - 14} 100 C${x - 14} 80 ${x - 6} 70 ${x} 62 C${x - 4} 80 ${x - 8} 100 ${x - 8} 116Z`)}
    ${flower(x, 120, 10, i ? C.pink : C.white)}${flakes(x - 18, 70, 36, 80, 10, 40 + i)}`,
      )
      .join(""),

  jewellery: ({ c = C.lav400 }) => {
    let beads = "";
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = 30 + t * 140;
      const y = 30 + 4 * 62 * t * (1 - t);
      beads += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${C.gold}" ${S}/>`;
    }
    return `<path d="M30 30 Q100 154 170 30" fill="none" stroke="${C.gold}" stroke-width="1.5"/>${beads}
      <path d="M100 92 L130 124 L100 176 L70 124Z" fill="${c}" ${S}/>${shine("M100 100 L84 124 L96 150Z")}
      ${flower(100, 128, 10, C.white)}${flakes(76, 100, 48, 70, 12, 41)}
      <circle cx="40" cy="160" r="12" fill="${c}" ${S}/>${flower(40, 160, 5, C.pink)}<circle cx="160" cy="160" r="12" fill="${c}" ${S}/>${flower(160, 160, 5, C.pink)}
      <path d="M40 140 v8 M160 140 v8" stroke="${C.gold}" stroke-width="2"/>`;
  },

  tray: ({ c = C.teal }) => `
    <rect x="10" y="94" width="16" height="34" rx="6" fill="${C.gold}" ${S}/>
    <rect x="174" y="94" width="16" height="34" rx="6" fill="${C.gold}" ${S}/>
    <rect x="20" y="58" width="160" height="104" rx="22" fill="${C.gold}" ${S}/>
    <rect x="26" y="64" width="148" height="92" rx="18" fill="${c}" ${S}/>
    <path d="M26 112 Q60 92 96 110 T174 100 V138 Q140 128 110 140 T26 134Z" fill="${C.white}" opacity="0.55"/>
    <path d="M26 112 Q60 92 96 110 T174 100" fill="none" stroke="${C.white}" stroke-width="3"/>
    <path d="M26 138 Q70 120 110 140 T174 130" fill="none" stroke="${C.cream}" stroke-width="2.2"/>
    ${flakes(30, 66, 140, 88, 30, 51)}`,

  chain: ({ c = C.rose }) => {
    let links = "";
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const x = 32 + t * 136;
      const y = 26 + 4 * 66 * t * (1 - t);
      links += `<ellipse transform="rotate(${(t - 0.5) * 140} ${x} ${y})" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="3" fill="none" stroke="${C.gold}" stroke-width="2.2"/>`;
    }
    return `${links}<circle cx="100" cy="96" r="5" fill="none" stroke="${C.gold}" stroke-width="2.4"/>
      <path d="M100 172 C40 132 60 92 100 116 C140 92 160 132 100 172Z" fill="${c}" ${S}/>
      ${shine("M76 120 C80 108 92 108 96 118 C88 116 82 120 80 130Z")}${flakes(72, 110, 56, 50, 14, 61)}${flower(100, 136, 8, C.white)}`;
  },

  mirror: ({ c = C.lav400 }) => `
    <path d="M100 18 C140 14 178 44 182 92 C186 140 152 184 104 184 C54 186 18 152 18 104 C16 56 56 22 100 18Z" fill="${c}" ${S}/>
    <path d="M100 30 C134 26 168 52 170 96 C172 136 142 172 104 172 C62 174 30 146 30 104 C28 62 64 34 100 30Z" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.7"/>
    ${flakes(24, 24, 152, 156, 34, 71)}
    <circle cx="100" cy="100" r="52" fill="${C.gold}" ${S}/>
    <circle cx="100" cy="100" r="47" fill="#E6EEF9" ${S}/>
    <path d="M72 88 L96 64 M78 108 L114 72" stroke="${C.white}" stroke-width="5" stroke-linecap="round"/>`,

  bookmark: ({ c = C.lav300 }) => `
    <rect x="70" y="16" width="60" height="156" rx="8" fill="${C.white}" ${S}/>
    <rect x="70" y="16" width="60" height="156" rx="8" fill="${c}" opacity="0.45"/>
    <circle cx="100" cy="30" r="5" fill="${C.lav50}" ${S}/>
    ${leaf(92, 70, -70, 26)}${leaf(106, 120, 250, 26)}
    ${flower(100, 64, 12, C.pink)}${flower(96, 104, 9, C.white, C.lav400)}${flower(104, 140, 11, C.rose)}
    ${flakes(74, 40, 52, 128, 14, 81)}
    <path d="M100 25 C120 12 128 6 140 2" fill="none" stroke="${C.plum}" stroke-width="2"/>
    <path d="M138 0 l10 18 l-14 -4z" fill="${C.plum}" ${S}/>`,

  pen: ({ c = C.lav400 }) => `
    <g transform="rotate(-30 100 100)">
      <rect x="86" y="14" width="28" height="140" rx="10" fill="${c}" ${S}/>
      ${shine("M90 20 h7 v126 h-7z")}
      ${flakes(88, 20, 24, 130, 26, 91)}
      ${flower(100, 70, 7, C.white)}${flower(100, 112, 6, C.pink)}
      <rect x="84" y="24" width="32" height="10" rx="3" fill="${C.gold}" ${S}/>
      <path d="M86 150 H114 L100 186Z" fill="${C.gold}" ${S}/>
      <path d="M100 176 V186" ${S}/>
    </g>`,

  thali: ({ c = C.lav400 }) => `
    <circle cx="100" cy="100" r="84" fill="${C.gold}" ${S}/>
    <circle cx="100" cy="100" r="72" fill="${c}" ${S}/>
    ${[...Array(12)].map((_, i) => `<circle cx="${(100 + Math.cos((i / 12) * Math.PI * 2) * 78).toFixed(1)}" cy="${(100 + Math.sin((i / 12) * Math.PI * 2) * 78).toFixed(1)}" r="2.4" fill="${C.white}"/>`).join("")}
    ${shine("M40 90 Q50 50 96 34 Q66 60 56 96Z")}
    ${flakes(34, 34, 132, 132, 28, 101)}
    <circle cx="64" cy="70" r="13" fill="${C.gold}" ${S}/><circle cx="64" cy="70" r="9" fill="${C.red}"/>
    <circle cx="136" cy="70" r="13" fill="${C.gold}" ${S}/><circle cx="136" cy="70" r="9" fill="${C.orange}"/>
    ${flower(64, 138, 10, C.orange, C.gold, 8)}${flower(136, 138, 10, C.pink)}
    <path d="M74 112 Q100 140 126 112Z" fill="${C.orange}" ${S}/>
    <ellipse cx="100" cy="112" rx="26" ry="5" fill="${C.gold}" ${S}/>
    ${wick(110, 112, 104)}${flame(110, 104, 0.9)}`,

  carhanging: ({ c = C.lav300 }) => `
    <path d="M100 0 V58" stroke="${C.plum}" stroke-width="2"/>
    ${[14, 28, 42].map((y) => `<circle cx="100" cy="${y}" r="4.5" fill="${C.gold}" ${S}/>`).join("")}
    <circle cx="100" cy="104" r="46" fill="${C.gold}" ${S}/>
    <circle cx="100" cy="104" r="40" fill="${c}" ${S}/>
    <path d="M100 128 C72 108 80 84 100 98 C120 84 128 108 100 128Z" fill="${C.white}" ${S}/>
    <circle cx="92" cy="104" r="4" fill="${C.lav400}"/><circle cx="108" cy="104" r="4" fill="${C.lav400}"/>
    ${flakes(64, 68, 72, 72, 18, 111)}
    <path d="M100 150 V162" stroke="${C.plum}" stroke-width="2"/>
    <path d="M92 162 h16 l6 32 h-28z" fill="${C.plum}" ${S}/>`,

  bangles: ({ c = C.lav400 }) =>
    [
      [74, 112, c],
      [126, 112, C.rose],
      [100, 82, C.teal],
    ]
      .map(
        ([x, y, col], i) => `
    <circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${INK}" stroke-width="16"/>
    <circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${col}" stroke-width="13"/>
    <circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${C.gold}" stroke-width="1.6" stroke-dasharray="2 7"/>
    <path d="M${x - 40} ${y - 26} A48 48 0 0 1 ${x - 10} ${y - 47}" fill="none" stroke="${C.white}" stroke-width="3" opacity="${0.6 + i * 0.1}"/>`,
      )
      .join(""),

  flowercandle: ({ c = C.lav300 }) => `
    ${[...Array(6)].map((_, i) => `<ellipse transform="rotate(${i * 60} 100 120)" cx="100" cy="78" rx="26" ry="40" fill="${c}" ${S}/>`).join("")}
    ${[...Array(6)].map((_, i) => `<path transform="rotate(${i * 60} 100 120)" d="M100 90 V56" stroke="${C.white}" stroke-width="2" opacity="0.7"/>`).join("")}
    ${flakes(40, 60, 120, 120, 26, 121)}
    <circle cx="100" cy="120" r="26" fill="${C.gold}" ${S}/>
    <ellipse cx="100" cy="114" rx="18" ry="6" fill="${C.cream}" ${S}/>
    <path d="M82 114 V128 Q100 136 118 128 V114" fill="${C.cream}" ${S}/>
    ${wick(100, 112, 104)}${flame(100, 104)}`,

  namestand: ({ c = C.lav400, label = "LOVE" }) => `
    <rect x="16" y="150" width="168" height="22" rx="6" fill="${C.lav200}" ${S}/>
    ${text(100, 146, label, 54, c, `stroke="${INK}" stroke-width="1.6" letter-spacing="2"`)}
    ${flakes(24, 100, 152, 48, 26, 131)}
    ${flower(36, 160, 6, C.white)}${flower(164, 160, 6, C.pink)}`,

  bowl: ({ c = C.lav400 }) => `
    <ellipse cx="100" cy="166" rx="40" ry="7" fill="${INK}" opacity="0.15"/>
    <path d="M28 90 Q32 164 100 166 Q168 164 172 90Z" fill="${c}" ${S}/>
    <path d="M46 116 Q80 100 104 122 T160 112" fill="none" stroke="${C.white}" stroke-width="3" opacity="0.8"/>
    <path d="M56 140 Q90 124 120 144" fill="none" stroke="${C.cream}" stroke-width="2"/>
    ${flakes(36, 96, 128, 60, 22, 141)}
    <ellipse cx="100" cy="90" rx="72" ry="16" fill="${C.gold}" ${S}/>
    <ellipse cx="100" cy="90" rx="66" ry="12" fill="${C.lav100}" ${S}/>
    <circle cx="90" cy="88" r="5" fill="${C.gold}" ${S}/><circle cx="108" cy="90" r="4" fill="${C.white}" ${S}/>`,

  polaroid: ({ c = C.lav300 }) =>
    [
      [-8, 64, 104, C.pink],
      [6, 108, 96, c],
    ]
      .map(
        ([r, x, y, bg]) => `
    <g transform="rotate(${r} ${x} ${y})">
      <rect x="${x - 48}" y="${y - 62}" width="96" height="120" fill="${C.white}" ${S}/>
      <rect x="${x - 40}" y="${y - 54}" width="80" height="80" fill="${bg}"/>
      <circle cx="${x + 20}" cy="${y - 36}" r="8" fill="${C.gold}"/>
      <path d="M${x - 40} ${y + 26} L${x - 14} ${y - 6} L${x + 4} ${y + 12} L${x + 16} ${y} L${x + 40} ${y + 26}Z" fill="${C.lav500}"/>
      <rect x="${x - 40}" y="${y - 54}" width="80" height="80" fill="none" ${S}/>
      <circle cx="${x}" cy="${y - 62}" r="8" fill="${C.red}" ${S}/>
    </g>`,
      )
      .join(""),

  nameplate: ({ c = C.lav400, label = "The Sharmas" }) => `
    <path d="M60 50 L100 20 L140 50" fill="none" stroke="${C.gold}" stroke-width="2.4"/>
    <circle cx="100" cy="20" r="5" fill="${C.gold}" ${S}/>
    <rect x="12" y="50" width="176" height="100" rx="16" fill="${C.gold}" ${S}/>
    <rect x="18" y="56" width="164" height="88" rx="12" fill="${c}" ${S}/>
    ${shine("M24 64 h40 l-20 74 h-20z")}
    ${flakes(22, 60, 156, 80, 30, 151)}
    ${text(100, 108, label, 18)}
    <path d="M60 120 h80" stroke="${C.white}" stroke-width="1.6" opacity="0.8"/>
    ${flower(34, 128, 9, C.pink)}${flower(166, 128, 9, C.white)}${leaf(42, 140, -20, 16)}${leaf(158, 140, 200, 16)}`,

  /* candles */
  candleTeddy: ({ c = C.pink }) => `
    <ellipse cx="100" cy="178" rx="48" ry="7" fill="${INK}" opacity="0.14"/>
    <ellipse cx="100" cy="142" rx="44" ry="36" fill="${c}" ${S}/>
    <ellipse cx="100" cy="146" rx="22" ry="20" fill="${C.cream}" ${S}/>
    <circle cx="62" cy="168" r="12" fill="${c}" ${S}/><circle cx="138" cy="168" r="12" fill="${c}" ${S}/>
    ${teddyFace(100, 86, 30, c)}
    ${wick(100, 56, 46)}${flame(100, 46)}`,

  candleRose: ({ c = C.rose }) => `
    <ellipse cx="100" cy="170" rx="70" ry="12" fill="${C.lav200}" ${S}/>
    ${leaf(46, 160, 200, 30)}${leaf(154, 160, -20, 30)}
    <path d="M40 126 Q40 76 100 72 Q160 76 160 126 Q160 166 100 166 Q40 166 40 126Z" fill="${c}" ${S}/>
    <path d="M52 120 Q60 90 100 88 Q140 90 148 120" fill="none" ${S}/>
    <path d="M64 138 Q70 108 100 104 Q130 108 136 138" fill="none" ${S}/>
    <path d="M80 128 Q84 114 100 112 Q118 114 120 130 Q110 140 96 136 Q86 132 92 124 Q100 120 106 126" fill="none" ${S}/>
    ${shine("M50 116 Q56 94 80 86 Q64 102 60 122Z")}
    ${wick(100, 112, 102)}${flame(100, 102)}`,

  candleDaisy: ({ c = C.lav200 }) => `
    <ellipse cx="100" cy="176" rx="50" ry="8" fill="${INK}" opacity="0.14"/>
    <path d="M58 80 V164 Q100 182 142 164 V80" fill="${c}" ${S}/>
    <ellipse cx="100" cy="80" rx="42" ry="12" fill="${C.cream}" ${S}/>
    ${flower(80, 122, 14, C.white, C.gold, 8)}${flower(122, 146, 11, C.white, C.gold, 8)}${flower(124, 108, 8, C.white, C.gold, 8)}
    ${leaf(86, 148, 40, 16)}
    ${wick(100, 80, 70)}${flame(100, 70)}`,

  candleJar: ({ c = C.lav300 }) => `
    <ellipse cx="100" cy="178" rx="50" ry="7" fill="${INK}" opacity="0.14"/>
    <rect x="56" y="56" width="88" height="120" rx="14" fill="${C.lav50}" opacity="0.7" ${S}/>
    <path d="M58 102 H142 V164 Q142 174 132 174 H68 Q58 174 58 164Z" fill="${c}"/>
    <rect x="56" y="56" width="88" height="120" rx="14" fill="none" ${S}/>
    <rect x="62" y="40" width="76" height="18" rx="4" fill="${C.gold}" ${S}/>
    <rect x="70" y="114" width="60" height="38" rx="4" fill="${C.white}" ${S}/>
    ${text(100, 130, "open me", 11, C.plum)}
    <path d="M100 136 C92 130 92 144 100 148 C108 144 108 130 100 136Z" fill="${C.red}"/>
    <g transform="rotate(-20 154 150)"><rect x="140" y="140" width="34" height="14" rx="6" fill="${C.cream}" ${S}/><path d="M154 140 v14" stroke="${C.red}" stroke-width="2.4"/></g>`,

  candleGel: ({ c = C.sky }) => `
    <ellipse cx="100" cy="176" rx="46" ry="7" fill="${INK}" opacity="0.14"/>
    <path d="M58 62 H142 L132 172 H68Z" fill="${c}" opacity="0.55" ${S}/>
    <path d="M60 82 H140" stroke="${C.white}" stroke-width="2"/>
    ${shine("M66 70 h10 l-6 94 h-8z")}
    <path d="M78 160 l10 -18 l10 18z" fill="${C.pink}" ${S}/>
    <path d="M116 148 l3 8 l9 0 l-7 5 l3 9 l-8 -5 l-8 5 l3 -9 l-7 -5 l9 0z" fill="${C.orange}" ${S}/>
    ${[...Array(10)].map((_, i) => `<circle cx="${70 + (i * 37) % 60}" cy="${96 + (i * 23) % 50}" r="${1.5 + (i % 3)}" fill="${C.white}" opacity="0.9"/>`).join("")}
    ${wick(100, 82, 56)}${flame(100, 56)}`,

  candleCoffee: () => {
    const left = (y) => 58 + ((y - 56) * 12) / 120;
    const right = (y) => 142 - ((y - 56) * 12) / 120;
    const band = (y1, y2, col) => `<path d="M${left(y1)} ${y1} H${right(y1)} L${right(y2)} ${y2} H${left(y2)}Z" fill="${col}"/>`;
    return `<ellipse cx="100" cy="180" rx="46" ry="7" fill="${INK}" opacity="0.14"/>
      ${band(80, 108, C.cream)}${band(108, 140, "#C8946A")}${band(140, 176, C.choco)}
      <path d="M58 56 H142 L130 176 H70Z" fill="${C.white}" opacity="0.18" ${S}/>
      <ellipse cx="100" cy="80" rx="40" ry="7" fill="${C.white}" ${S}/>
      <path d="M118 30 L110 92" stroke="${C.lav400}" stroke-width="6" stroke-linecap="round"/>
      ${[[80, 76, 20], [94, 72, -30], [128, 78, 60]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="${C.choco}" ${S}/><path d="M${x - 6} ${y} q6 -3 12 0" fill="none" stroke="${C.cream}"/></g>`).join("")}
      ${wick(100, 80, 70)}${flame(100, 70, 0.9)}`;
  },

  candleCustom: ({ c = C.lav300, label = "A ♥ R" }) => `
    <ellipse cx="100" cy="178" rx="44" ry="7" fill="${INK}" opacity="0.14"/>
    <path d="M62 64 V164 Q100 182 138 164 V64" fill="${c}" ${S}/>
    <ellipse cx="100" cy="64" rx="38" ry="10" fill="${C.cream}" ${S}/>
    <rect x="70" y="96" width="60" height="44" rx="6" fill="${C.white}" ${S}/>
    ${text(100, 124, label, 15, C.plum)}
    ${flower(74, 154, 7, C.pink)}${flower(126, 154, 7, C.white)}
    ${wick(100, 64, 54)}${flame(100, 54)}`,

  sketch: ({ framed = true }) => {
    const portrait = (ox, oy) => `
      <path d="M${ox - 22} ${oy + 54} Q${ox - 30} ${oy + 30} ${ox} ${oy + 28} Q${ox + 30} ${oy + 30} ${ox + 22} ${oy + 54}" fill="none" stroke="#6B6578" stroke-width="1.4"/>
      <ellipse cx="${ox}" cy="${oy}" rx="16" ry="20" fill="none" stroke="#6B6578" stroke-width="1.4"/>
      <path d="M${ox - 18} ${oy - 2} Q${ox - 18} ${oy - 26} ${ox} ${oy - 24} Q${ox + 22} ${oy - 24} ${ox + 18} ${oy + 4} M${ox - 16} ${oy - 10} Q${ox - 4} ${oy - 18} ${ox + 14} ${oy - 12}" fill="none" stroke="#4A4458" stroke-width="2"/>
      <path d="M${ox - 7} ${oy - 2} h4 M${ox + 4} ${oy - 2} h4 M${ox - 1} ${oy + 2} l-1 6 h3 M${ox - 5} ${oy + 12} q5 3 10 0" fill="none" stroke="#4A4458" stroke-width="1.2"/>
      ${[...Array(8)].map((_, i) => `<path d="M${ox + 10 + i * 2} ${oy + 34 + i} l8 -8" stroke="#9A93A8" stroke-width="0.8"/>`).join("")}`;
    if (framed)
      return `<rect x="34" y="18" width="132" height="166" fill="${C.brown}" ${S}/>
        <rect x="42" y="26" width="116" height="150" fill="${C.cream}" ${S}/>
        <rect x="52" y="36" width="96" height="130" fill="${C.white}" ${S}/>${portrait(100, 88)}`;
    return `<g transform="rotate(-5 100 100)"><rect x="44" y="24" width="112" height="150" fill="${C.white}" ${S}/>${portrait(100, 86)}</g>
      <g transform="rotate(35 160 150)"><rect x="152" y="100" width="10" height="80" fill="${C.gold}" ${S}/><path d="M152 180 L157 194 L162 180Z" fill="${C.cream}" ${S}/></g>`;
  },

  painting: ({ kind = "field" }) => `
    <path d="M70 120 L50 192 M130 120 L150 192 M100 20 V192" stroke="${C.brown}" stroke-width="5" stroke-linecap="round"/>
    <rect x="34" y="24" width="132" height="104" fill="${C.white}" ${S}/>
    ${
      kind === "mandala"
        ? `<rect x="38" y="28" width="124" height="96" fill="${C.plum}"/>
      ${[38, 30, 22, 14, 7].map((r, i) => `<circle cx="100" cy="76" r="${r}" fill="none" stroke="${[C.gold, C.pink, C.white, C.teal, C.gold][i]}" stroke-width="3" stroke-dasharray="0.1 5" stroke-linecap="round"/>`).join("")}
      <circle cx="100" cy="76" r="3" fill="${C.white}"/>`
        : `<rect x="38" y="28" width="124" height="96" fill="${C.pink}"/>
      <rect x="38" y="28" width="124" height="48" fill="${C.lav100}"/>
      <circle cx="132" cy="54" r="12" fill="${C.gold}"/>
      <path d="M38 80 Q100 66 162 82 V124 H38Z" fill="${C.green}" opacity="0.7"/>
      ${[...Array(9)].map((_, i) => `<path d="M${44 + i * 14} 124 L${64 + i * 6} 84" stroke="${C.lav500}" stroke-width="4" stroke-dasharray="3 2"/>`).join("")}`
    }
    <rect x="38" y="28" width="124" height="96" fill="none" ${S}/>`,

  bouquet: ({ c = C.lav300, kind = "flowers" }) => {
    const back = `<path d="M36 84 L100 186 L164 84 Q100 58 36 84Z" fill="${C.lav100}" ${S}/>`;
    const front = `<path d="M52 108 L100 186 L148 108 Q100 128 52 108Z" fill="${c}" ${S}/><path d="M100 186 L76 122" stroke="${C.white}" stroke-width="1.6" opacity="0.7"/>`;
    const bow = `<path d="M100 156 l-20 -10 v20z M100 156 l20 -10 v20z" fill="${C.plum}" ${S}/><circle cx="100" cy="156" r="5" fill="${C.plum}" ${S}/><path d="M98 160 l-8 22 M102 160 l8 22" stroke="${C.plum}" stroke-width="2.4"/>`;
    const leaves = `${leaf(58, 92, 200, 26)}${leaf(142, 92, -20, 26)}`;
    let inner = "";
    if (kind === "chocolate")
      inner = `${[[70, 84], [100, 74], [130, 84], [84, 104], [116, 104], [100, 50], [74, 58], [126, 58]].map(([x, y], i) => (i % 3 === 2 ? `<circle cx="${x}" cy="${y}" r="13" fill="${C.choco}" ${S}/><path d="M${x - 8} ${y - 2} q8 -6 16 0" fill="none" stroke="${C.gold}" stroke-width="1.6"/>` : `<circle cx="${x}" cy="${y}" r="13" fill="${C.gold}" ${S}/><path d="M${x - 7} ${y - 4} l5 5 m3 -6 l4 8" stroke="${C.white}" stroke-width="1.4"/>`)).join("")}`;
    else if (kind === "teddy") inner = `${rose(64, 76, 12, C.red)}${rose(136, 76, 12, C.red)}${flower(70, 50, 9, C.white)}${flower(130, 50, 9, C.white)}${teddyFace(100, 70, 26)}`;
    else if (kind === "real") inner = `${[[100, 56], [76, 74], [124, 74], [88, 96], [112, 96], [62, 96], [138, 96]].map(([x, y]) => rose(x, y, 13, C.red)).join("")}${[...Array(14)].map((_, i) => `<circle cx="${50 + ((i * 41) % 100)}" cy="${40 + ((i * 29) % 60)}" r="2.6" fill="${C.white}" ${S}/>`).join("")}`;
    else if (kind === "photo")
      inner = `${[[-18, 70, 66], [0, 100, 52], [18, 130, 66]].map(([r, x, y]) => `<path d="M${x} ${y + 20} L${100} 110" stroke="${C.brown}" stroke-width="1.6"/><g transform="rotate(${r} ${x} ${y})"><rect x="${x - 18}" y="${y - 22}" width="36" height="42" fill="${C.white}" ${S}/><rect x="${x - 14}" y="${y - 18}" width="28" height="28" fill="${C.lav300}"/><path d="M${x} ${y + 6} c-8 -6 -6 -14 0 -9 c6 -5 8 3 0 9z" fill="${C.red}"/></g>`).join("")}${flower(66, 100, 9, C.pink)}${flower(134, 100, 9, C.white)}`;
    else if (kind === "velvet" || kind === "pipes")
      inner = `${[[100, 56, C.lav500], [72, 76, C.pink], [128, 76, C.rose], [86, 100, C.white], [114, 100, C.lav400]].map(([x, y, col]) => pipeFlower(x, y, kind === "pipes" ? 16 : 18, col)).join("")}`;
    else if (kind === "custom")
      inner = `${rose(76, 80, 12, C.rose)}${flower(124, 80, 12, C.white)}${rose(100, 60, 13, C.red)}${pipeFlower(100, 100, 14, C.lav500)}
        <path d="M140 110 l20 4 l-4 20 l-20 -4z" fill="${C.cream}" ${S}/>${text(148, 126, "♥", 12, C.red)}`;
    else inner = `${rose(100, 58, 14, C.rose)}${flower(74, 76, 13, C.pink)}${flower(126, 76, 13, C.white)}${rose(88, 98, 12, C.red)}${flower(114, 98, 11, C.lav400)}`;
    return back + leaves + inner + front + bow;
  },

  velvetFlowers: () => `
    <path d="M70 120 Q76 80 70 50 M100 120 V36 M130 120 Q124 84 132 60" fill="none" stroke="${C.green}" stroke-width="4" stroke-dasharray="1.5 1.5"/>
    ${leaf(100, 90, -30, 20)}${leaf(100, 100, 210, 20)}
    ${pipeFlower(70, 50, 22, C.pink)}${pipeFlower(100, 36, 22, C.lav500)}${pipeFlower(132, 60, 22, C.rose)}
    <path d="M70 120 H130 L124 178 Q100 186 76 178Z" fill="${C.lav100}" opacity="0.8" ${S}/>
    ${shine("M78 126 h8 l-2 46 h-6z")}`,

  minipot: () => `
    <ellipse cx="100" cy="180" rx="40" ry="6" fill="${INK}" opacity="0.14"/>
    ${[[-40, 72], [-15, 56], [20, 58], [45, 76]].map(([a, l]) => `<ellipse transform="rotate(${a} 100 118)" cx="100" cy="${118 - l / 2}" rx="11" ry="${l / 2}" fill="none" stroke="${C.green}" stroke-width="3.4" stroke-dasharray="1.2 1.6"/>`).join("")}
    ${pipeFlower(100, 58, 18, C.lav500)}
    <rect x="56" y="114" width="88" height="16" rx="3" fill="#C9784E" ${S}/>
    <path d="M62 130 H138 L128 178 H72Z" fill="#D98A5F" ${S}/>
    ${flower(100, 152, 8, C.white)}`,

  purse: ({ c = C.lav400 }) => `
    <path d="M62 86 Q100 20 138 86" fill="none" stroke="${INK}" stroke-width="8"/>
    <path d="M62 86 Q100 20 138 86" fill="none" stroke="${c}" stroke-width="5.6" stroke-dasharray="1.6 1.4"/>
    <path d="M40 86 H160 L148 172 H52Z" fill="${c}" ${S}/>
    ${[100, 116, 132, 148, 162].map((y) => `<path d="M46 ${y} Q60 ${y - 5} 74 ${y} T102 ${y} T130 ${y} T156 ${y}" fill="none" stroke="${C.white}" stroke-width="2" opacity="0.6" stroke-dasharray="1.4 1.6"/>`).join("")}
    <path d="M40 86 Q100 120 160 86" fill="${C.lav300}" ${S}/>
    ${pipeFlower(100, 104, 14, C.pink)}`,

  hamper: ({ label = "Sister", c = C.lav400 }) => `
    <path d="M44 112 Q100 20 156 112" fill="none" stroke="${C.brown}" stroke-width="6"/>
    <rect x="58" y="70" width="40" height="48" rx="3" fill="${C.choco}" ${S}/><path d="M78 70 v48" stroke="${C.gold}" stroke-width="2"/>
    <rect x="102" y="62" width="44" height="56" rx="3" fill="${C.pink}" ${S}/>${text(124, 96, "♥", 18, C.red)}
    <circle cx="86" cy="104" r="12" fill="${C.gold}" ${S}/>
    <path d="M24 108 Q60 98 100 106 T176 104" fill="none" stroke="${C.red}" stroke-width="3"/>
    ${flower(100, 104, 14, c, C.gold, 8)}<circle cx="100" cy="104" r="3" fill="${C.white}"/>
    <path d="M30 112 H170 L156 178 H44Z" fill="#C99A5B" ${S}/>
    ${[124, 140, 156, 170].map((y) => `<path d="M36 ${y} H164" stroke="${C.brown}" stroke-width="1.4" opacity="0.6"/>`).join("")}
    ${[50, 70, 90, 110, 130, 150].map((x) => `<path d="M${x} 112 L${x - 4} 178" stroke="${C.brown}" stroke-width="1.4" opacity="0.6"/>`).join("")}
    <rect x="62" y="132" width="76" height="26" rx="4" fill="${C.white}" ${S}/>${text(100, 150, `For ${label}`, 12, C.plum)}`,

  valentine: () => `
    <path d="M100 182 C20 126 30 56 76 56 C90 56 100 66 100 76 C100 66 110 56 124 56 C170 56 180 126 100 182Z" fill="${C.red}" ${S}/>
    <path d="M100 168 C38 122 48 70 78 70 C92 70 100 80 100 90 C100 80 108 70 122 70 C152 70 162 122 100 168Z" fill="${C.pink}" ${S}/>
    ${rose(80, 100, 13, C.red)}${rose(118, 98, 13, C.red)}${rose(100, 126, 13, C.rose)}
    <circle cx="74" cy="128" r="9" fill="${C.gold}" ${S}/><circle cx="126" cy="126" r="9" fill="${C.choco}" ${S}/>
    <path d="M100 56 Q90 30 70 34 Q74 50 100 56 Q110 30 130 34 Q126 50 100 56" fill="${C.lav400}" ${S}/>`,

  rakhi: ({ c = C.lav400 }) => `
    <path d="M6 112 Q50 96 100 104 T194 100" fill="none" stroke="${C.red}" stroke-width="5"/>
    <path d="M6 112 Q50 96 100 104 T194 100" fill="none" stroke="${C.gold}" stroke-width="1.6" stroke-dasharray="3 3"/>
    <path d="M6 112 l-2 26 M6 112 l6 24 M194 100 l2 26 M194 100 l-6 24" stroke="${C.red}" stroke-width="3"/>
    <circle cx="4" cy="140" r="5" fill="${C.gold}" ${S}/><circle cx="196" cy="128" r="5" fill="${C.gold}" ${S}/>
    ${[...Array(16)].map((_, i) => `<circle cx="${(100 + Math.cos((i / 16) * Math.PI * 2) * 46).toFixed(1)}" cy="${(102 + Math.sin((i / 16) * Math.PI * 2) * 46).toFixed(1)}" r="4" fill="${C.white}" ${S}/>`).join("")}
    ${flower(100, 102, 40, c, C.gold, 8)}
    ${flower(100, 102, 18, C.gold, C.red, 6)}<circle cx="100" cy="102" r="5" fill="${C.white}" ${S}/>`,

  navratri: () => `
    <g transform="rotate(-28 100 100)"><rect x="92" y="8" width="14" height="176" rx="6" fill="${C.gold}" ${S}/>${[30, 70, 110, 150].map((y, i) => `<rect x="92" y="${y}" width="14" height="14" fill="${[C.red, C.green, C.lav500, C.orange][i]}"/>`).join("")}</g>
    <g transform="rotate(28 100 100)"><rect x="94" y="8" width="14" height="176" rx="6" fill="${C.gold}" ${S}/>${[30, 70, 110, 150].map((y, i) => `<rect x="94" y="${y}" width="14" height="14" fill="${[C.lav500, C.orange, C.red, C.green][i]}"/>`).join("")}</g>
    <circle cx="100" cy="132" r="48" fill="${C.orange}" ${S}/>
    <ellipse cx="100" cy="86" rx="22" ry="7" fill="${C.red}" ${S}/>
    ${[...Array(18)].map((_, i) => `<circle cx="${(100 + Math.cos((i / 18) * Math.PI * 2) * 32).toFixed(1)}" cy="${(132 + Math.sin((i / 18) * Math.PI * 2) * 32).toFixed(1)}" r="3" fill="${C.gold}" ${S}/>`).join("")}
    ${flower(100, 132, 14, C.red, C.gold, 8)}
    ${wick(100, 84, 76)}${flame(100, 76)}`,

  diwali: () => {
    const diya = (x, y, s) => `
      <path d="M${x - 30 * s} ${y} Q${x} ${y + 34 * s} ${x + 30 * s} ${y}Z" fill="${C.orange}" ${S}/>
      <ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${7 * s}" fill="${C.gold}" ${S}/>
      ${[-16, 0, 16].map((d) => `<circle cx="${x + d * s}" cy="${y + 12 * s}" r="${2.4 * s}" fill="${C.red}"/>`).join("")}
      ${wick(x + 18 * s, y - 2 * s, y - 8 * s)}${flame(x + 18 * s, y - 8 * s, s)}`;
    return `${[...Array(20)].map((_, i) => `<circle cx="${(100 + Math.cos((i / 20) * Math.PI * 2) * 86).toFixed(1)}" cy="${(120 + Math.sin((i / 20) * Math.PI * 2) * 54).toFixed(1)}" r="3.5" fill="${[C.red, C.gold, C.lav500, C.green][i % 4]}"/>`).join("")}
      ${flower(100, 160, 16, C.pink, C.gold, 8)}${diya(60, 120, 0.9)}${diya(140, 120, 0.9)}${diya(100, 92, 1.1)}`;
  },

  swing: () => `
    <path d="M30 186 L46 40 Q100 4 154 40 L170 186" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
    <path d="M30 186 L46 40 Q100 4 154 40 L170 186" fill="none" ${S}/>
    ${[66, 134].map((x) => `<path d="M${x} 30 V128" stroke="${C.gold}" stroke-width="1.2"/>${[...Array(12)].map((_, i) => `<circle cx="${x}" cy="${36 + i * 8}" r="3.2" fill="${C.white}" ${S}/>`).join("")}`).join("")}
    <rect x="56" y="128" width="88" height="14" rx="4" fill="${C.lav400}" ${S}/>
    <rect x="60" y="116" width="80" height="12" rx="4" fill="${C.red}" ${S}/>
    ${flower(100, 108, 10, C.pink)}
    <path d="M100 26 Q96 6 100 -2" stroke="${C.green}" stroke-width="2" fill="none"/>
    <ellipse cx="100" cy="10" rx="10" ry="14" fill="${C.green}" ${S}/><ellipse cx="100" cy="12" rx="5" ry="7" fill="${C.teal}"/><circle cx="100" cy="13" r="2.6" fill="${C.plum}"/>`,

  customGift: ({ c = C.lav400 }) => `
    <rect x="22" y="96" width="96" height="80" fill="${c}" ${S}/>
    <rect x="16" y="80" width="108" height="20" fill="${C.lav300}" ${S}/>
    <rect x="62" y="80" width="16" height="96" fill="${C.gold}" ${S}/>
    <path d="M70 80 C50 56 38 70 54 80 M70 80 C90 56 102 70 86 80" fill="none" stroke="${C.gold}" stroke-width="5"/>
    <g transform="rotate(8 150 110)">
      <rect x="112" y="50" width="70" height="88" rx="4" fill="${C.white}" ${S}/>
      <rect x="120" y="58" width="54" height="56" fill="${C.lav100}"/>
      <circle cx="160" cy="72" r="6" fill="${C.gold}"/>
      <path d="M120 114 L138 90 L150 104 L158 96 L174 114Z" fill="${C.lav400}"/>
      ${text(147, 130, "your photo", 9, C.plum)}
    </g>
    <rect x="120" y="150" width="58" height="34" rx="3" fill="${C.cream}" ${S}/>
    <path d="M128 160 h40 M128 168 h34 M128 176 h24" stroke="${C.lav400}" stroke-width="1.6"/>`,
};

/* ---------- scene composition ---------- */
const W = 800;
const H = 1000;

function defs(id, from, to) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>`;
}
function sparkles(seed, n = 10) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const x = 40 + r() * 720;
    const y = 40 + r() * 920;
    const s = 6 + r() * 10;
    out += `<path d="M${x} ${y - s} L${x + s * 0.25} ${y - s * 0.25} L${x + s} ${y} L${x + s * 0.25} ${y + s * 0.25} L${x} ${y + s} L${x - s * 0.25} ${y + s * 0.25} L${x - s} ${y} L${x - s * 0.25} ${y - s * 0.25}Z" fill="${C.white}" opacity="${(0.5 + r() * 0.4).toFixed(2)}"/>`;
  }
  return out;
}
function svg(body, label, w = W, h = H) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${body}</svg>`;
}
function place(motif, params, x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${motifs[motif](params)}</g>`;
}
function sprig(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 Q-6 -60 -14 -110 M0 0 Q4 -70 10 -120 M0 0 Q12 -50 26 -96" fill="none" stroke="${C.green}" stroke-width="2.4"/>
    ${[...Array(9)].map((_, i) => `<ellipse cx="${-14 + (i % 3) * 0.5 + (i < 3 ? 0 : 0)}" cy="${-110 + i * 6}" rx="3.4" ry="5" fill="${C.lav500}"/>`).join("").replace(/cx="-14/g, 'cx="-14')}
    ${[...Array(8)].map((_, i) => `<ellipse cx="${10 - i * 0.6}" cy="${-120 + i * 6}" rx="3.4" ry="5" fill="${C.lav400}"/>`).join("")}
    ${[...Array(7)].map((_, i) => `<ellipse cx="${26 - i * 1.4}" cy="${-96 + i * 6}" rx="3.4" ry="5" fill="${C.lav500}"/>`).join("")}
  </g>`;
}
function vase(x, y) {
  return `<path d="M${x - 34} ${y} Q${x - 50} ${y - 60} ${x - 20} ${y - 110} H${x + 20} Q${x + 50} ${y - 60} ${x + 34} ${y}Z" fill="${C.white}" ${S}/>${sprig(x, y - 108, 1.1)}${sprig(x - 8, y - 104, 0.9)}`;
}

const backgrounds = [
  [C.lav50, C.lav200],
  ["#FBF3FA", C.pink],
  [C.lav100, C.lav300],
];

/** 1: hero shot · 2: close-up · 3: styled on a shelf */
function productImage(spec, view, label) {
  const [motif, params = {}] = spec;
  const seed = hash(label);
  const [from, to] = backgrounds[(view - 1 + (seed % 2)) % backgrounds.length];
  let body = defs("bg", from, to) + `<rect width="${W}" height="${H}" fill="url(#bg)"/>` + sparkles(seed + view, 12);
  if (view === 1) {
    body += `<ellipse cx="400" cy="830" rx="250" ry="26" fill="${C.plum}" opacity="0.12"/>` + place(motif, params, 100, 220, 3);
  } else if (view === 2) {
    body += `<circle cx="400" cy="500" r="360" fill="${C.white}" opacity="0.35"/>` + place(motif, params, -40, 80, 4.4);
  } else {
    body += `<rect x="0" y="760" width="${W}" height="240" fill="${C.white}" opacity="0.55"/><path d="M0 760 H${W}" stroke="${C.plum}" stroke-width="3" opacity="0.25"/>`;
    body += vase(640, 760) + place(motif, params, 70, 280, 2.4);
    body += `<rect x="560" y="700" width="140" height="60" rx="4" fill="${C.lav300}" ${S}/><rect x="620" y="700" width="20" height="60" fill="${C.gold}"/>`;
  }
  return svg(body, label);
}

function categoryImage(spec, label, seed) {
  const [motif, params = {}] = spec;
  const [from, to] = backgrounds[seed % backgrounds.length];
  return svg(
    defs("bg", from, to) +
      `<rect width="${W}" height="${H}" fill="url(#bg)"/>${sparkles(seed, 14)}<circle cx="400" cy="500" r="300" fill="${C.white}" opacity="0.4"/>` +
      `<ellipse cx="400" cy="830" rx="240" ry="24" fill="${C.plum}" opacity="0.12"/>` +
      place(motif, params, 100, 220, 3),
    label,
  );
}

function scene(w, h, items, label, seed, colors = [C.lav100, C.lav300]) {
  let body = defs("bg", colors[0], colors[1]) + `<rect width="${w}" height="${h}" fill="url(#bg)"/>` + sparkles(seed, 18).replace(/(\d+\.?\d*)/g, (m) => m);
  body += `<rect x="0" y="${h * 0.78}" width="${w}" height="${h * 0.22}" fill="${C.white}" opacity="0.5"/>`;
  for (const [motif, params, x, y, s] of items) body += place(motif, params, x, y, s);
  return svg(body, label, w, h);
}

/* ---------- catalogue (slug → motif) — keep in sync with src/data/products.ts ---------- */
const products = {
  "ocean-resin-wall-clock": ["clock", { c: C.teal }],
  "pressed-flower-photo-frame": ["frame", { c: C.lav300 }],
  "lavender-resin-mobile-stand": ["stand", { c: C.lav300 }],
  "varmala-preservation-block": ["varmala"],
  "alphabet-initial-keychain": ["keychain", { kind: "alpha", label: "A", c: C.lav400 }],
  "coffee-beans-keychain": ["keychain", { kind: "coffee" }],
  "name-and-god-keychain": ["keychain", { kind: "name", label: "Shree", c: C.rose }],
  "teddy-keychain": ["keychain", { kind: "teddy", c: C.pink }],
  "personalised-pet-dog-tag": ["dogtag", { c: C.sky }],
  "floral-resin-tissue-holder": ["tissue", { c: C.lav300 }],
  "resin-tea-light-holder": ["tealight", { c: C.lav400 }],
  "ganpati-resin-frame": ["frame", { c: C.gold, inner: "ganpati" }],
  "pressed-flower-earrings": ["earrings", { c: C.lav300 }],
  "resin-pendant-jewellery-set": ["jewellery", { c: C.lav400 }],
  "ocean-wave-serving-tray": ["tray", { c: C.teal }],
  "heart-pendant-chain": ["chain", { c: C.rose }],
  "agate-mirror-decor": ["mirror", { c: C.lav400 }],
  "pressed-flower-bookmark": ["bookmark", { c: C.lav300 }],
  "glitter-resin-pen": ["pen", { c: C.lav400 }],
  "resin-art-pooja-thali": ["thali", { c: C.lav400 }],
  "photo-car-hanging": ["carhanging", { c: C.lav300 }],
  "resin-bangles-set": ["bangles", { c: C.lav400 }],
  "flower-candle-holder": ["flowercandle", { c: C.lav300 }],
  "resin-name-stand": ["namestand", { c: C.lav400, label: "LOVE" }],
  "resin-trinket-bowl": ["bowl", { c: C.lav400 }],
  "magnetic-polaroid-photos": ["polaroid", { c: C.lav300 }],
  "resin-house-name-plate": ["nameplate", { c: C.lav400 }],
  "teddy-candle": ["candleTeddy", { c: C.pink }],
  "rose-candle": ["candleRose", { c: C.rose }],
  "daisy-candle": ["candleDaisy", { c: C.lav200 }],
  "secret-message-candle": ["candleJar", { c: C.lav300 }],
  "ocean-gel-candle": ["candleGel", { c: C.sky }],
  "coffee-ice-latte-candle": ["candleCoffee"],
  "customised-name-candle": ["candleCustom", { c: C.lav300 }],
  "custom-pencil-portrait-sketch": ["sketch", { framed: true }],
  "couple-portrait-sketch": ["sketch", { framed: false }],
  "lavender-field-canvas-painting": ["painting", { kind: "field" }],
  "mandala-dot-painting": ["painting", { kind: "mandala" }],
  "chocolate-bouquet": ["bouquet", { kind: "chocolate", c: C.lav400 }],
  "velvet-flower-bouquet": ["bouquet", { kind: "velvet", c: C.pink }],
  "teddy-bouquet": ["bouquet", { kind: "teddy", c: C.lav300 }],
  "real-flowers-bouquet": ["bouquet", { kind: "real", c: C.lav400 }],
  "photo-bouquet": ["bouquet", { kind: "photo", c: C.rose }],
  "velvet-pipes-bouquet": ["bouquet", { kind: "pipes", c: C.lav300 }],
  "customised-bouquet": ["bouquet", { kind: "custom", c: C.plum }],
  "velvet-pipe-flowers": ["velvetFlowers"],
  "velvet-mini-pot": ["minipot"],
  "velvet-pipe-purse": ["purse", { c: C.lav400 }],
  "rakhi-hamper-for-sister": ["hamper", { label: "Sister", c: C.pink }],
  "rakhi-hamper-for-brother": ["hamper", { label: "Brother", c: C.lav400 }],
  "valentine-gift-box": ["valentine"],
  "designer-rakhi-set": ["rakhi", { c: C.lav400 }],
  "navratri-garba-decor": ["navratri"],
  "diwali-diya-set": ["diwali"],
  "pearl-swing-for-kanha-ji": ["swing"],
  "customised-photo-gift": ["customGift", { c: C.lav400 }],
};

const categories = {
  resin: ["clock", { c: C.teal }],
  candles: ["candleRose", { c: C.rose }],
  sketches: ["sketch", { framed: true }],
  paintings: ["painting", { kind: "field" }],
  bouquets: ["bouquet", { kind: "flowers", c: C.lav400 }],
  "velvet-pipes": ["velvetFlowers"],
  hampers: ["hamper", { label: "Sister", c: C.pink }],
  festive: ["diwali"],
  "other-products": ["swing"],
  customised: ["customGift", { c: C.lav400 }],
};

/* ---------- write ---------- */
function resetDir(dir) {
  mkdirSync(dir, { recursive: true });
  for (const file of readdirSync(dir)) if (file.endsWith(".svg")) rmSync(join(dir, file));
}

const productDir = join(root, "products");
const categoryDir = join(root, "categories");
const siteDir = join(root, "site");
[productDir, categoryDir, siteDir].forEach(resetDir);

let count = 0;
for (const [slug, spec] of Object.entries(products)) {
  for (const view of [1, 2, 3]) {
    writeFileSync(join(productDir, `${slug}-${view}.svg`), productImage(spec, view, `${slug} ${view}`));
    count++;
  }
}
Object.entries(categories).forEach(([slug, spec], i) => {
  writeFileSync(join(categoryDir, `${slug}.svg`), categoryImage(spec, slug, i));
  count++;
});

const site = {
  "hero.svg": [1200, 1400, [
    ["bouquet", { kind: "flowers", c: C.lav400 }, 330, 240, 3.2],
    ["candleRose", { c: C.rose }, 60, 760, 2.2],
    ["frame", { c: C.lav300 }, 760, 700, 2.1],
    ["keychain", { kind: "alpha", label: "C", c: C.lav400 }, 80, 300, 1.4],
    ["rakhi", { c: C.lav400 }, 820, 300, 1.5],
  ], [C.lav100, C.lav300]],
  "craft.svg": [1200, 1000, [
    ["tray", { c: C.teal }, 120, 380, 2.6],
    ["pen", { c: C.lav400 }, 720, 300, 2.0],
    ["earrings", { c: C.lav300 }, 800, 600, 1.6],
    ["bookmark", { c: C.lav300 }, 120, 60, 1.6],
  ], [C.plum, C.lav400]],
  "about-story.svg": [1200, 1000, [
    ["clock", { c: C.teal }, 90, 200, 2.6],
    ["candleTeddy", { c: C.pink }, 640, 380, 2.4],
  ], [C.lav50, C.lav200]],
  "about-craft.svg": [1200, 1000, [
    ["hamper", { label: "You", c: C.lav400 }, 80, 300, 2.8],
    ["velvetFlowers", {}, 680, 260, 2.6],
  ], ["#FBF3FA", C.pink]],
  "about-values.svg": [1200, 1000, [
    ["varmala", {}, 300, 140, 3.4],
  ], [C.lav100, C.lav300]],
};
Object.entries(site).forEach(([file, [w, h, items, colors]], i) => {
  writeFileSync(join(siteDir, file), scene(w, h, items, file.replace(".svg", ""), 900 + i, colors));
  count++;
});

console.log(`Wrote ${count} illustrations to ${root}`);
