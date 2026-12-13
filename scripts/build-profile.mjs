// Generates the profile's SVG images from profile.config.json, then updates the ?v= hashes in README.md.
//
//   node scripts/build-profile.mjs
//
// Output (assets/), each in a light and a dark version:
//   header-*.svg               name, subtitle, typing line, CI pipeline
//   about-*.svg / -narrow      terminal-style About card (narrow version for phones)
//   stack-*.svg / -narrow      tech stack grouped as chips (narrow version for phones)
//
// No dependencies, no network. GitHub shows README images through its image proxy, which cannot load web fonts,
// so text uses system font stacks; chip widths assume a monospace font (see MONO_W).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(join(ROOT, 'profile.config.json'), 'utf8'));
const OUT = join(ROOT, 'assets');

// Same palette as the portfolio (navy blue accent) on GitHub's own light and dark backgrounds.
const THEMES = {
  light: { plate: '#f6f8fa', border: '#d0d7de', text: '#1f2328', muted: '#59636e', accent: '#1e3a8a', soft: '#e0e7ff' },
  dark: { plate: '#161b22', border: '#30363d', text: '#e6edf3', muted: '#9198a1', accent: '#93c5fd', soft: '#1e2a4a' },
};
const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
const MONO_W = 0.62; // advance width of one monospace glyph, in em; a little wide on purpose, so nothing is cut off

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r = (n) => Math.round(n * 100) / 100;
const monoWidth = (text, size) => [...text].length * size * MONO_W;

function svg(width, height, label, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<style>
  .sans { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; }
  .static { display: none; }
  @media (prefers-reduced-motion: reduce) { .anim { display: none; } .static { display: inline; } }
</style>
${body}
</svg>
`;
}

// Word-wraps text so that each line fits maxChars monospace characters.
function wrap(text, maxChars) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if ([...next].length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// ---------- header: name, subtitle, typing line, pipeline ----------

// Typing effect with SMIL (CSS cannot type character by character): each line has a clip rectangle whose width
// grows one character at a time during its slot of the cycle, and a cursor that follows the last character.
function typing(lines, x, y, size, t) {
  const charW = size * MONO_W;
  const SLOT = 4.5; // seconds per line
  const TYPE = 0.45; // share of the slot spent typing; the rest holds the full line
  const total = SLOT * lines.length;
  let defs = '';
  let body = '';

  lines.forEach((line, i) => {
    const chars = [...line].length;
    const start = (i * SLOT) / total;
    const end = ((i + 1) * SLOT) / total;
    const times = [];
    const widths = [];
    const shown = [];
    const push = (time, w, on) => { times.push(r(time * 1e4) / 1e4); widths.push(r(w)); shown.push(on); };

    if (start > 0) push(0, 0, 0);
    for (let k = 0; k <= chars; k++) push(start + ((end - start) * TYPE * k) / chars, k * charW, 1);
    if (end < 1) push(end, 0, 0);
    push(1, end < 1 ? 0 : chars * charW, end < 1 ? 0 : 1);

    const keyTimes = times.join(';');
    defs += `<clipPath id="type${i}"><rect x="${x}" y="${y - size}" height="${size * 1.4}" width="0">
  <animate attributeName="width" dur="${total}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${keyTimes}" values="${widths.join(';')}"/>
</rect></clipPath>\n`;
    body += `<text class="mono anim" x="${x}" y="${y}" font-size="${size}" fill="${t.accent}" clip-path="url(#type${i})">${esc(line)}</text>
<rect class="anim" x="${x}" y="${y - size * 0.85}" width="${r(size * 0.55)}" height="${size}" fill="${t.accent}" opacity="0">
  <animate attributeName="x" dur="${total}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${keyTimes}" values="${widths.map((w) => r(x + w + 2)).join(';')}"/>
  <animate attributeName="opacity" dur="${total}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${keyTimes}" values="${shown.join(';')}"/>
</rect>\n`;
  });

  // Reduced motion: the first line, fully written, no cursor.
  body += `<text class="mono static" x="${x}" y="${y}" font-size="${size}" fill="${t.accent}">${esc(lines[0])}</text>\n`;
  return { defs, body };
}

function pipeline(steps, x, y, t) {
  const size = 14;
  const h = 30;
  let cx = x;
  let out = '';
  steps.forEach((step, i) => {
    const label = `✓ ${step}`;
    const w = monoWidth(label, size) + 24;
    out += `<rect x="${r(cx)}" y="${y}" width="${r(w)}" height="${h}" rx="15" fill="${t.soft}" stroke="${t.accent}" stroke-width="1"/>
<text class="mono" x="${r(cx + 12)}" y="${y + 20}" font-size="${size}" fill="${t.text}">${esc(label)}</text>\n`;
    cx += w;
    if (i < steps.length - 1) {
      out += `<path d="M${r(cx + 6)} ${y + h / 2} h18 m-6 -5 l6 5 l-6 5" fill="none" stroke="${t.muted}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>\n`;
      cx += 30;
    }
  });
  return out;
}

function header(t) {
  const W = 1000;
  const H = 290;
  const type = typing(cfg.typing, 72, 188, 20, t);
  const body = `<defs>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="${t.accent}" opacity="0.18"/></pattern>
${type.defs}</defs>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.plate}" stroke="${t.border}"/>
<rect x="560" y="1" width="439" height="${H - 2}" rx="14" fill="url(#dots)"/>
<text class="sans" x="48" y="96" font-size="50" font-weight="700" fill="${t.text}">${esc(cfg.name)}</text>
<text class="mono" x="50" y="136" font-size="18" fill="${t.muted}">${esc(cfg.subtitle)}</text>
<text class="mono" x="48" y="188" font-size="20" fill="${t.muted}">&gt;</text>
${type.body}
${pipeline(cfg.pipeline, 48, 226, t)}`;
  return svg(W, H, `${cfg.name}: ${cfg.subtitle}. ${cfg.typing.join('. ')}.`, body);
}

// ---------- About: terminal window ----------

function about(t, width) {
  const size = width < 700 ? 13 : 15;
  const lh = Math.round(size * 1.65);
  const pad = 24;
  const maxChars = Math.floor((width - 2 * pad - 16) / (size * MONO_W));
  const rows = [];
  for (const { cmd, out } of cfg.about.lines) {
    rows.push({ kind: 'cmd', text: cmd });
    for (const line of wrap(out, maxChars)) rows.push({ kind: 'out', text: line });
  }
  rows.push({ kind: 'cursor' });

  const top = 36 + 20;
  const H = top + rows.length * lh + 14;
  const prompt = cfg.about.prompt;
  const promptW = monoWidth(`${prompt} `, size);
  let body = `<rect x="0.5" y="0.5" width="${width - 1}" height="${H - 1}" rx="12" fill="${t.plate}" stroke="${t.border}"/>
<path d="M0.5 36 H${width - 0.5}" stroke="${t.border}"/>
<circle cx="20" cy="18" r="6" fill="#ff5f56"/><circle cx="40" cy="18" r="6" fill="#ffbd2e"/><circle cx="60" cy="18" r="6" fill="#27c93f"/>
<text class="mono" x="${width / 2}" y="23" font-size="13" fill="${t.muted}" text-anchor="middle">about-me — bash</text>\n`;

  rows.forEach((row, i) => {
    const y = top + i * lh + size;
    if (row.kind === 'out') {
      body += `<text class="mono" x="${pad + 16}" y="${y}" font-size="${size}" fill="${t.text}">${esc(row.text)}</text>\n`;
    } else {
      body += `<text class="mono" x="${pad}" y="${y}" font-size="${size}"><tspan fill="${t.accent}" font-weight="700">${esc(prompt)}</tspan> <tspan fill="${t.muted}">${esc(row.text || '')}</tspan></text>\n`;
      if (row.kind === 'cursor') {
        body += `<rect x="${r(pad + promptW)}" y="${r(y - size * 0.85)}" width="${r(size * 0.55)}" height="${size}" fill="${t.accent}">
  <animate attributeName="opacity" values="1;0;1" keyTimes="0;0.5;1" dur="1.1s" calcMode="discrete" repeatCount="indefinite"/>
</rect>\n`;
      }
    }
  });

  const label = cfg.about.lines.map(({ cmd, out }) => `${cmd}: ${out}`).join('. ');
  return svg(width, H, `About me. ${label}`, body);
}

// ---------- tech stack: chips by group ----------

function stack(t, width) {
  const narrow = width < 700;
  const size = 13;
  const chipH = 26;
  const gap = 8;
  const pad = 24;
  const labelW = narrow ? 0 : 130;
  let y = pad;
  let body = '';

  for (const { group, items } of cfg.stack) {
    if (narrow) {
      body += `<text class="sans" x="${pad}" y="${y + 14}" font-size="14" font-weight="700" fill="${t.accent}">${esc(group)}</text>\n`;
      y += 24;
    } else {
      body += `<text class="sans" x="${pad}" y="${y + 18}" font-size="14" font-weight="700" fill="${t.accent}">${esc(group)}</text>\n`;
    }
    let x = pad + labelW;
    for (const item of items) {
      const w = monoWidth(item, size) + 20;
      if (x + w > width - pad && x > pad + labelW) {
        x = pad + labelW;
        y += chipH + gap;
      }
      body += `<rect x="${r(x)}" y="${y}" width="${r(w)}" height="${chipH}" rx="6" fill="${t.soft}"/>
<text class="mono" x="${r(x + 10)}" y="${y + 18}" font-size="${size}" fill="${t.text}">${esc(item)}</text>\n`;
      x += w + gap;
    }
    y += chipH + (narrow ? 16 : 12);
  }

  const H = y + pad - 12;
  const plate = `<rect x="0.5" y="0.5" width="${width - 1}" height="${H - 1}" rx="12" fill="${t.plate}" stroke="${t.border}"/>\n`;
  const label = cfg.stack.map(({ group, items }) => `${group}: ${items.join(', ')}`).join('. ');
  return svg(width, H, `Tech stack. ${label}`, plate + body);
}

// ---------- write files, then refresh the ?v= hashes in README.md ----------

mkdirSync(OUT, { recursive: true });
const files = {};
for (const [name, t] of Object.entries(THEMES)) {
  files[`header-${name}.svg`] = header(t);
  files[`about-${name}.svg`] = about(t, 1000);
  files[`about-${name}-narrow.svg`] = about(t, 560);
  files[`stack-${name}.svg`] = stack(t, 1000);
  files[`stack-${name}-narrow.svg`] = stack(t, 560);
}

const readmePath = join(ROOT, 'README.md');
let readme = readFileSync(readmePath, 'utf8');
for (const [file, content] of Object.entries(files)) {
  writeFileSync(join(OUT, file), content);
  // The hash changes exactly when the file does, so GitHub's image cache fetches it again only then.
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 10);
  const pattern = new RegExp(`assets/${file.replace('.', '\\.')}(\\?v=[0-9a-f]+)?(?=["'])`, 'g');
  readme = readme.replace(pattern, `assets/${file}?v=${hash}`);
  console.log(`assets/${file}  ${hash}`);
}
writeFileSync(readmePath, readme);
