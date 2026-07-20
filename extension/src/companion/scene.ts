/**
 * Scene composition — the layered forest that lives inside the
 * companion's Shadow DOM. The scene is the only visual artifact the
 * user sees. Per docs/COMPANION-DESIGN.md §3 "Visual Philosophy":
 *
 *   "Trees — silhouettes, soft, layered
 *    Light — ambient, time-of-day, never spotlight
 *    Sky — present but not dominant; carries time and weather
 *    Ground — minimal, almost implied
 *    Movement — leaves, branches, drift, breath; never gesture"
 *
 * The scene is a single SVG. Trees are organic curves, not geometric
 * icons. The palette is applied via CSS custom properties (set on the
 * host element by the theme system).
 *
 * The scene is intentionally sparse. Visual exploration may evolve
 * the silhouettes, the number of trees, the moon's position, the
 * ground treatment. The structure (svg, layered trees, sky, celestial,
 * ground, drift layer, reveal layer) is the contract.
 */

export const SCENE_VIEWBOX = {
  width: 800,
  height: 480,
};

export type ScenePart =
  | 'sky'
  | 'celestial'
  | 'ground'
  | 'trees-bg'
  | 'trees-mg'
  | 'trees-fg'
  | 'drift'
  | 'reveal';

/**
 * Renders the forest scene as a single SVG string. The SVG uses
 * CSS custom properties (var(--forest-*)) for color, so the theme
 * system can re-skin it without touching the markup.
 *
 * Tree silhouettes are stylized curves, not geometric shapes. They
 * are not art; they are placeholders that hold the composition. The
 * visual exploration phase will refine them.
 */
export function renderSceneSvg(): string {
  return `<svg
    class="forest-scene"
    viewBox="0 0 ${SCENE_VIEWBOX.width} ${SCENE_VIEWBOX.height}"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="forest-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--forest-sky-top)" />
        <stop offset="100%" stop-color="var(--forest-sky-bottom)" />
      </linearGradient>
      <radialGradient id="forest-celestial-glow">
        <stop offset="0%" stop-color="var(--forest-celestial-color)" stop-opacity="0.6" />
        <stop offset="40%" stop-color="var(--forest-celestial-glow)" stop-opacity="0.4" />
        <stop offset="100%" stop-color="var(--forest-celestial-glow)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Sky -->
    <rect class="forest-sky" x="0" y="0" width="${SCENE_VIEWBOX.width}" height="${SCENE_VIEWBOX.height}" fill="url(#forest-sky)" />

    <!-- Celestial body (moon by default; sun in day palette) -->
    <g class="forest-celestial">
      <circle class="forest-celestial-glow" cx="640" cy="120" r="120" fill="url(#forest-celestial-glow)" />
      <circle class="forest-celestial-body" cx="640" cy="120" r="36" fill="var(--forest-celestial-color)" />
    </g>

    <!-- Ground (minimal, almost implied) -->
    <rect class="forest-ground" x="0" y="${SCENE_VIEWBOX.height - 36}" width="${SCENE_VIEWBOX.width}" height="36" fill="var(--forest-ground)" />

    <!-- Background trees -->
    <g class="forest-trees forest-trees-bg" data-sway="bg">
      ${tree({ x: 80, baseHeight: 110, crownHeight: 80, crownWidth: 70, lean: 0.05 })}
      ${tree({ x: 180, baseHeight: 130, crownHeight: 90, crownWidth: 80, lean: -0.04 })}
      ${tree({ x: 290, baseHeight: 105, crownHeight: 70, crownWidth: 65, lean: 0.06 })}
      ${tree({ x: 400, baseHeight: 145, crownHeight: 100, crownWidth: 85, lean: -0.02 })}
      ${tree({ x: 510, baseHeight: 120, crownHeight: 85, crownWidth: 75, lean: 0.03 })}
    </g>

    <!-- Midground trees -->
    <g class="forest-trees forest-trees-mg" data-sway="mg">
      ${tree({ x: 30, baseHeight: 170, crownHeight: 130, crownWidth: 110, lean: -0.03 })}
      ${tree({ x: 160, baseHeight: 200, crownHeight: 150, crownWidth: 130, lean: 0.04 })}
      ${tree({ x: 320, baseHeight: 180, crownHeight: 140, crownWidth: 115, lean: -0.05 })}
      ${tree({ x: 470, baseHeight: 215, crownHeight: 165, crownWidth: 140, lean: 0.02 })}
      ${tree({ x: 600, baseHeight: 190, crownHeight: 145, crownWidth: 125, lean: -0.04 })}
    </g>

    <!-- Foreground trees -->
    <g class="forest-trees forest-trees-fg" data-sway="fg">
      ${tree({ x: -20, baseHeight: 260, crownHeight: 200, crownWidth: 170, lean: 0.02 })}
      ${tree({ x: 110, baseHeight: 290, crownHeight: 220, crownWidth: 180, lean: -0.03 })}
      ${tree({ x: 250, baseHeight: 250, crownHeight: 195, crownWidth: 165, lean: 0.04 })}
      ${tree({ x: 380, baseHeight: 280, crownHeight: 215, crownWidth: 175, lean: -0.02 })}
      ${tree({ x: 520, baseHeight: 270, crownHeight: 205, crownWidth: 170, lean: 0.05 })}
      ${tree({ x: 660, baseHeight: 300, crownHeight: 230, crownWidth: 185, lean: -0.04 })}
    </g>

    <!-- Drifting elements (fireflies, leaves) -->
    <g class="forest-drift">
      <circle class="forest-drift-elem" data-drift="0" cx="0" cy="0" r="2.4" fill="var(--forest-drift-1)" />
      <circle class="forest-drift-elem" data-drift="1" cx="0" cy="0" r="2.0" fill="var(--forest-drift-1)" />
      <ellipse class="forest-drift-elem" data-drift="2" cx="0" cy="0" rx="3" ry="1.4" fill="var(--forest-drift-2)" transform="rotate(20)" />
      <ellipse class="forest-drift-elem" data-drift="3" cx="0" cy="0" rx="2.6" ry="1.2" fill="var(--forest-drift-3)" transform="rotate(-30)" />
    </g>
  </svg>`;
}

type TreeArgs = {
  x: number;
  baseHeight: number;
  crownHeight: number;
  crownWidth: number;
  lean: number;
};

/**
 * A single tree — trunk + organic crown, drawn as a smooth curve.
 * The crown is a single closed path with a slight asymmetric lean.
 * No geometric shapes, no perfect circles, no straight lines.
 */
function tree({ x, baseHeight, crownHeight, crownWidth, lean }: TreeArgs): string {
  const groundY = SCENE_VIEWBOX.height - 36;
  const baseY = groundY;
  const topY = groundY - baseHeight;
  const trunkTopX = x + lean * 30;
  const trunkTopY = topY + crownHeight * 0.15;
  const crownTopX = trunkTopX + lean * 50;
  const crownTopY = topY - crownHeight * 0.1;

  // Crown as a closed organic curve. Slightly asymmetric.
  const cw = crownWidth;
  const ch = crownHeight;
  const cx = crownTopX;
  const cy = crownTopY;

  const crownPath = `
    M ${trunkTopX} ${trunkTopY}
    C ${cx - cw * 0.55} ${cy + ch * 0.2}, ${cx - cw * 0.65} ${cy - ch * 0.4}, ${cx - cw * 0.25} ${cy - ch * 0.55}
    C ${cx - cw * 0.6} ${cy - ch * 0.85}, ${cx + cw * 0.2} ${cy - ch * 0.95}, ${cx + cw * 0.35} ${cy - ch * 0.6}
    C ${cx + cw * 0.7} ${cy - ch * 0.4}, ${cx + cw * 0.55} ${cy + ch * 0.15}, ${cx + cw * 0.15} ${cy + ch * 0.3}
    C ${cx - cw * 0.1} ${cy + ch * 0.5}, ${trunkTopX - 4} ${cy + ch * 0.4}, ${trunkTopX} ${trunkTopY}
    Z
  `;

  return `
    <g class="forest-tree" transform="translate(${x} 0)">
      <path class="forest-tree-trunk" d="M ${-3} ${baseY} L ${trunkTopX - x - 2} ${trunkTopY} L ${trunkTopX - x + 2} ${trunkTopY} L ${3} ${baseY} Z" />
      <path class="forest-tree-crown" d="${crownPath}" />
    </g>
  `;
}
