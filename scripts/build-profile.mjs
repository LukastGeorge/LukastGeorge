// Generates the profile's SVG images from profile.config.json, then updates the ?v= hashes in README.md.
//
//   node scripts/build-profile.mjs
//
// Output (assets/), each in a light and a dark version:
//   run-*.svg / -narrow        the profile drawn as a CI run: name, then one step per claim (narrow version for phones)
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
  light: { plate: '#f6f8fa', border: '#d0d7de', text: '#1f2328', muted: '#59636e', accent: '#1e3a8a', soft: '#e0e7ff', wait: '#9a6700', logoMin: 1.6 },
  dark: { plate: '#161b22', border: '#30363d', text: '#e6edf3', muted: '#9198a1', accent: '#93c5fd', soft: '#1e2a4a', wait: '#d29922', logoMin: 2.0 },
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

// ---------- run banner: the profile drawn as a CI run summary ----------

// Status icons, centred on (cx, cy).
const icon = {
  queued: (cx, cy, t) => `<circle cx="${cx}" cy="${cy}" r="8" fill="none" stroke="${t.muted}" stroke-width="1.5" stroke-dasharray="2 3"/>`,
  running: (cx, cy, t) => `<g><circle cx="${cx}" cy="${cy}" r="8" fill="none" stroke="${t.border}" stroke-width="2"/>
<path d="M${cx} ${cy - 8} A8 8 0 0 1 ${cx + 8} ${cy}" fill="none" stroke="${t.wait}" stroke-width="2" stroke-linecap="round">
  <animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="0.8s" repeatCount="indefinite"/>
</path></g>`,
  passed: (cx, cy, t) => `<g><circle cx="${cx}" cy="${cy}" r="9" fill="${t.accent}"/>
<path d="M${cx - 4} ${cy} l3 3 l5.5 -6" fill="none" stroke="${t.plate}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  waiting: (cx, cy, t, pulse) => `<g>${pulse ? `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="${t.wait}" stroke-width="1.5">
  <animate attributeName="r" values="9;16" dur="1.6s" repeatCount="indefinite"/>
  <animate attributeName="opacity" values="0.8;0" dur="1.6s" repeatCount="indefinite"/>
</circle>` : ''}<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="${t.wait}" stroke-width="2"/>
<path d="M${cx} ${cy - 4.5} V${cy} l3.5 2.5" fill="none" stroke="${t.wait}" stroke-width="1.8" stroke-linecap="round"/></g>`,
};

// Shows `content` from `begin` seconds on (and hides it again at `end`, if given). Plays once per page view.
const during = (content, begin, end) => `<g opacity="0">
  <set attributeName="opacity" to="1" begin="${begin}s" fill="freeze"/>${end === undefined ? '' : `
  <set attributeName="opacity" to="0" begin="${end}s" fill="freeze"/>`}
${content}</g>`;

function run(t, width) {
  const narrow = width < 700;
  const { steps } = cfg.run;
  const pad = narrow ? 20 : 32;
  const nameSize = narrow ? 30 : 44;
  const size = narrow ? 13 : 15;
  const nameColX = pad + 30;
  const detailX = nameColX + (narrow ? 0 : 118);
  const maxChars = Math.floor((width - detailX - pad) / (size * MONO_W));
  const lineH = Math.round(size * 1.55);

  // Vertical layout: name, subtitle, dashed rule, then the step rows (on phones the detail goes under the name).
  const titleY = (narrow ? 50 : 58) + nameSize;
  const subtitleY = titleY + (narrow ? 26 : 32);
  const ruleY = subtitleY + 18;
  let y = ruleY + (narrow ? 30 : 34);
  const rows = steps.map((step) => {
    const lines = wrap(step.detail, maxChars);
    const row = { ...step, y, lines };
    y += (narrow ? lineH : 0) + lines.length * lineH + (narrow ? 12 : 10);
    return row;
  });
  const footerY = y + 14;
  const H = footerY + 40;

  // Timeline: each step runs for STEP seconds after the previous one.
  const START = 0.5;
  const STEP = 0.45;
  const doneAt = (i) => r(START + STEP * (i + 1));

  const topBar = `<rect x="0.5" y="0.5" width="${width - 1}" height="${H - 1}" rx="14" fill="${t.plate}" stroke="${t.border}"/>
<path d="M0.5 44 H${width - 0.5}" stroke="${t.border}"/>
<g transform="translate(${pad} 14)"><circle cx="8" cy="8" r="7" fill="none" stroke="${t.muted}" stroke-width="1.5"/><path d="M8 4 v4 l3 2" fill="none" stroke="${t.muted}" stroke-width="1.5" stroke-linecap="round"/></g>
<text class="mono" x="${pad + 24}" y="27" font-size="13" fill="${t.muted}">${esc(cfg.run.workflow)} · Run #${cfg.run.number}</text>
${narrow ? '' : `<rect x="${r(pad + 24 + monoWidth(`${cfg.run.workflow} · Run #${cfg.run.number}`, 13) + 10)}" y="13" width="${r(monoWidth(cfg.run.branch, 12) + 16)}" height="20" rx="10" fill="${t.soft}"/>
<text class="mono" x="${r(pad + 24 + monoWidth(`${cfg.run.workflow} · Run #${cfg.run.number}`, 13) + 18)}" y="27" font-size="12" fill="${t.accent}">${esc(cfg.run.branch)}</text>`}`;

  const title = `<text class="sans" x="${pad}" y="${titleY}" font-size="${nameSize}" font-weight="700" fill="${t.text}">${esc(cfg.name)}</text>
<text class="mono" x="${pad + 2}" y="${subtitleY}" font-size="${narrow ? 13 : 16}" fill="${t.muted}">${esc(cfg.subtitle)}</text>`;

  // One step row, either in its final state (static) or animated from queued to passed / waiting.
  const stepRow = (row, i, animated) => {
    const cy = row.y - size * 0.35;
    const final = row.pending ? icon.waiting(pad + 9, cy, t, animated) : icon.passed(pad + 9, cy, t);
    let icons = final;
    let textOpacity = '';
    if (animated) {
      const runFrom = r(doneAt(i) - STEP);
      icons = during(icon.queued(pad + 9, cy, t), 0, runFrom)
        + during(icon.running(pad + 9, cy, t), runFrom, doneAt(i))
        + during(final, doneAt(i));
      textOpacity = `<animate attributeName="opacity" values="0.45;1" begin="${doneAt(i)}s" dur="0.2s" fill="freeze"/>`;
    }
    const detailY = narrow ? row.y + lineH : row.y;
    const detail = row.lines.map((l, k) => `<text class="mono" x="${detailX}" y="${detailY + k * lineH}" font-size="${size}" fill="${row.pending ? t.wait : t.text}">${esc(l)}</text>`).join('\n');
    return `${icons}
<g${animated ? ' opacity="0.45"' : ''}>${textOpacity}
<text class="mono" x="${nameColX}" y="${row.y}" font-size="${size}" font-weight="700" fill="${t.accent}">${esc(row.name)}</text>
${detail}
</g>`;
  };

  const last = doneAt(steps.length - 1);
  const summary = (text, color) => `<text class="mono" x="${pad}" y="${footerY + 10}" font-size="${narrow ? 12 : 14}" fill="${color}">${esc(text)}</text>`;
  const statusRight = (text, color) => narrow ? '' : `<text class="mono" x="${width - pad}" y="27" font-size="13" fill="${color}" text-anchor="end">${esc(text)}</text>`;

  const animated = `<g class="anim">
${rows.map((row, i) => stepRow(row, i, true)).join('\n')}
${during(summary('Running…', t.muted) + statusRight('● in progress', t.wait), 0, last)}
${during(summary(cfg.run.footer, t.text) + statusRight('✓ checks passed', t.accent), last)}
</g>`;
  const still = `<g class="static">
${rows.map((row, i) => stepRow(row, i, false)).join('\n')}
${summary(cfg.run.footer, t.text)}${statusRight('✓ checks passed', t.accent)}
</g>`;

  const separator = `<path d="M${pad} ${ruleY} H${width - pad}" stroke="${t.border}" stroke-dasharray="3 4"/>
<path d="M${pad} ${footerY - 12} H${width - pad}" stroke="${t.border}" stroke-dasharray="3 4"/>`;

  const label = `${cfg.name}, ${cfg.subtitle}. Drawn as a CI run: ${steps.map((s) => `${s.name}: ${s.detail}`).join('; ')}. ${cfg.run.footer}.`;
  return svg(width, H, label, `${topBar}\n${title}\n${separator}\n${animated}\n${still}`);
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

// ---------- tech stack: chips by group, each with its logo ----------

// Logos copied from Simple Icons (CC0) by scripts/vendor-icons.mjs; 24x24 viewBox, single path.
const LOGOS = JSON.parse(readFileSync(join(ROOT, 'icons', 'simple-icons.json'), 'utf8')).icons;

// WCAG contrast ratio between two #rrggbb colours.
function contrast(a, b) {
  const lum = (hex) => {
    const [R, G, B] = [0, 2, 4].map((i) => parseInt(hex.replace('#', '').slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// The logo in its brand colour, or in the text colour when the brand colour would vanish on the chip
// (black logos on dark chips, yellow on light ones). Items without a logo get a small generic glyph.
function logo(slug, x, y, size, t) {
  const icon = slug && LOGOS[slug];
  if (!icon) {
    const c = size / 2;
    return `<rect x="${r(x + c - 4.5)}" y="${r(y + c - 4.5)}" width="9" height="9" rx="2" transform="rotate(45 ${r(x + c)} ${r(y + c)})" fill="none" stroke="${t.accent}" stroke-width="1.6"/>`;
  }
  const brand = `#${icon.hex}`;
  // t.logoMin (contrast with the chip): 1.6 on light keeps Spring green and OpenID orange; 2.0 on dark also swaps
  // the dim grey and dark-blue logos (Keycloak, ZAP), which are hard to see on a navy chip.
  const fill = contrast(brand, t.soft) >= t.logoMin ? brand : t.text;
  return `<path transform="translate(${r(x)} ${r(y)}) scale(${r(size / 24)})" fill="${fill}" d="${icon.path}"><title>${esc(icon.title)}</title></path>`;
}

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
      const iconSize = 15;
      const w = monoWidth(item.name, size) + 20 + iconSize + 7;
      if (x + w > width - pad && x > pad + labelW) {
        x = pad + labelW;
        y += chipH + gap;
      }
      body += `<rect x="${r(x)}" y="${y}" width="${r(w)}" height="${chipH}" rx="6" fill="${t.soft}"/>
${logo(item.icon, x + 9, y + (chipH - iconSize) / 2, iconSize, t)}
<text class="mono" x="${r(x + 9 + iconSize + 7)}" y="${y + 18}" font-size="${size}" fill="${t.text}">${esc(item.name)}</text>\n`;
      x += w + gap;
    }
    y += chipH + (narrow ? 16 : 12);
  }

  const H = y + pad - 12;
  const plate = `<rect x="0.5" y="0.5" width="${width - 1}" height="${H - 1}" rx="12" fill="${t.plate}" stroke="${t.border}"/>\n`;
  const label = cfg.stack.map(({ group, items }) => `${group}: ${items.map((i) => i.name).join(', ')}`).join('. ');
  return svg(width, H, `Tech stack. ${label}`, plate + body);
}

// ---------- write files, then refresh the ?v= hashes in README.md ----------

mkdirSync(OUT, { recursive: true });
const files = {};
for (const [name, t] of Object.entries(THEMES)) {
  files[`run-${name}.svg`] = run(t, 1000);
  files[`run-${name}-narrow.svg`] = run(t, 560);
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
