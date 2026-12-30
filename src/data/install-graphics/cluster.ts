const server = (x: number, y: number, accent: string): string =>
  `<rect x="${x}" y="${y}" width="84" height="46" rx="8" fill="var(--base02)" stroke="${accent}" stroke-width="2"/>` +
  `<rect x="${x + 12}" y="${y + 12}" width="44" height="7" rx="3.5" fill="var(--base03)"/>` +
  `<rect x="${x + 12}" y="${y + 26}" width="56" height="7" rx="3.5" fill="var(--base03)"/>` +
  `<circle cx="${x + 70}" cy="${y + 15.5}" r="3.5" fill="${accent}"/>` +
  `<circle cx="${x + 70}" cy="${y + 29.5}" r="3.5" fill="var(--base0a)"/>`;

export const SVG = `<svg viewBox="0 0 320 180" class="ojuny-iw-graphic-svg" role="img" aria-hidden="true"><rect x="1" y="1" width="318" height="178" rx="18" fill="var(--base01)" stroke="var(--base02)"/>` +
  `<path d="M160 80v14M90 94h140M90 94v14M230 94v14" fill="none" stroke="var(--base0d)" stroke-width="2" stroke-linecap="round"/>` +
  `<circle cx="160" cy="94" r="4" fill="var(--base0d)"/>` +
  server(118, 34, "var(--base0d)") +
  server(48, 108, "var(--base05)") +
  server(188, 108, "var(--base05)") +
  `</svg>`;
