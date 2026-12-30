import { SVG as accountSvg } from "./install-graphics/account";
import { SVG as bootSvg } from "./install-graphics/boot";
import { SVG as buildSvg } from "./install-graphics/build";
import { SVG as clusterSvg } from "./install-graphics/cluster";
import { SVG as deploySvg } from "./install-graphics/deploy";
import { SVG as docsSvg } from "./install-graphics/docs";
import { SVG as gamepadSvg } from "./install-graphics/gamepad";
import { SVG as gitSvg } from "./install-graphics/git";
import { SVG as layoutSvg } from "./install-graphics/layout";
import { SVG as modulesSvg } from "./install-graphics/modules";
import { SVG as pairSvg } from "./install-graphics/pair";
import { SVG as panelSvg } from "./install-graphics/panel";
import { SVG as patchesSvg } from "./install-graphics/patches";
import { SVG as progressSvg } from "./install-graphics/progress";
import { SVG as rebootSvg } from "./install-graphics/reboot";
import { SVG as recoverySvg } from "./install-graphics/recovery";
import { SVG as shieldSvg } from "./install-graphics/shield";
import { SVG as stopSvg } from "./install-graphics/stop";
import { SVG as templateSvg } from "./install-graphics/template";
import { SVG as usbSvg } from "./install-graphics/usb";
import { SVG as welcomeSvg } from "./install-graphics/welcome";

export type GraphicKind =
  | "welcome"
  | "iso"
  | "usb"
  | "boot"
  | "template"
  | "account"
  | "disk"
  | "review"
  | "reboot"
  | "wizard"
  | "build"
  | "network"
  | "pair"
  | "deploy"
  | "liveimg"
  | "progress"
  | "git"
  | "shield"
  | "recovery"
  | "patches"
  | "panel"
  | "modules"
  | "cluster"
  | "stop"
  | "docs"
  | "gamepad"
  | "layout";

const frame = (inner: string): string =>
  `<svg class="ojuny-iw-graphic-svg" viewBox="0 0 320 180" role="img" aria-hidden="true"><rect x="1" y="1" width="318" height="178" rx="18" fill="var(--base01)" stroke="var(--base02)"/>${inner}</svg>`;

const label = (x: number, y: number, text: string): string =>
  `<text x="${x}" y="${y}" fill="var(--base04)" font-family="var(--__sl-font-mono)" font-size="10" letter-spacing="1.4">${text}</text>`;

const RAW_GRAPHIC_SVGS: Record<GraphicKind, string> = {
  welcome: welcomeSvg,
  iso: frame(
    `<rect x="58" y="42" width="204" height="94" rx="10" fill="var(--base02)" stroke="var(--base05)" stroke-width="2"/>` +
      `<path d="M59 64h202" stroke="var(--base03)" stroke-width="2"/><circle cx="74" cy="53" r="3" fill="var(--base03)"/><circle cx="85" cy="53" r="3" fill="var(--base03)"/>` +
      `<rect x="78" y="82" width="78" height="10" rx="5" fill="var(--base03)"/><rect x="78" y="104" width="112" height="10" rx="5" fill="var(--base03)"/><rect x="198" y="82" width="42" height="28" rx="8" fill="var(--base0d)"/>` +
      `<path d="M184 112l12 20 5-9 9-2z" fill="var(--base07)" stroke="var(--base01)" stroke-width="2" stroke-linejoin="round"/>`,
  ),
  usb: usbSvg,
  boot: bootSvg,
  template: templateSvg,
  account: accountSvg,
  disk: frame(
    `<rect x="48" y="62" width="224" height="58" rx="10" fill="var(--base02)" stroke="var(--base05)" stroke-width="2"/><rect x="58" y="72" width="44" height="38" rx="4" fill="var(--base0d)"/><rect x="108" y="72" width="102" height="38" rx="4" fill="var(--base03)"/><rect x="216" y="72" width="46" height="38" rx="4" fill="var(--base0a)"/>` +
      label(64, 144, "ESP") +
      label(142, 144, "ROOT") +
      label(226, 144, "HOME"),
  ),
  review: frame(
    `<rect x="78" y="34" width="164" height="124" rx="10" fill="var(--base02)" stroke="var(--base05)"/>` +
      [62, 90, 118]
        .map(
          (y) =>
            `<path d="M98 ${y}l6 6 11-12" fill="none" stroke="var(--base0d)" stroke-width="3"/><rect x="126" y="${y - 2}" width="${y === 90 ? 74 : 94}" height="7" rx="3" fill="var(--base03)"/>`,
        )
        .join(""),
  ),
  reboot: rebootSvg,
  wizard: frame(
    `<circle cx="78" cy="90" r="26" fill="var(--base02)" stroke="var(--base0d)" stroke-width="2"/><circle cx="78" cy="90" r="8" fill="var(--base01)" stroke="var(--base0d)" stroke-width="2"/>` +
      `<path d="M120 90h44M152 78l12 12-12 12" fill="none" stroke="var(--base0d)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<rect x="190" y="48" width="88" height="84" rx="10" fill="var(--base02)" stroke="var(--base05)" stroke-width="2"/>` +
      [66, 90, 114]
        .map(
          (y) =>
            `<circle cx="210" cy="${y}" r="5" fill="var(--base0d)"/><path d="M207 ${y}l2 2 4-4" fill="none" stroke="var(--base01)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="226" y="${y - 4}" width="${y === 90 ? 34 : 42}" height="8" rx="4" fill="var(--base03)"/>`,
        )
        .join(""),
  ),
  build: buildSvg,
  network: frame(
    `<rect x="42" y="58" width="82" height="56" rx="8" fill="var(--base02)" stroke="var(--base0d)" stroke-width="2"/><path d="M66 114h34M70 126h26" stroke="var(--base05)" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M148 86h44M176 72l14 14-14 14" fill="none" stroke="var(--base0d)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<rect x="214" y="58" width="82" height="56" rx="8" fill="var(--base02)" stroke="var(--base0a)" stroke-width="2"/><path d="M246 74v20M236 86l10 10 10-10" fill="none" stroke="var(--base0a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M240 114h30M246 126h18" stroke="var(--base05)" stroke-width="3" stroke-linecap="round"/>`,
  ),
  pair: pairSvg,
  deploy: deploySvg,
  liveimg: frame(
    `<rect x="86" y="60" width="168" height="62" rx="14" fill="var(--base02)" stroke="var(--base0d)" stroke-width="2"/><rect x="68" y="74" width="24" height="34" rx="4" fill="var(--base05)"/>` +
      `<rect x="102" y="72" width="44" height="38" rx="5" fill="var(--base0d)"/><rect x="150" y="72" width="90" height="38" rx="5" fill="var(--base0a)"/>` +
      `<path d="M186 98l12-12 12 12v10h-24z" fill="none" stroke="var(--base01)" stroke-width="2" stroke-linejoin="round"/>`,
  ),
  progress: progressSvg,
  git: gitSvg,
  shield: shieldSvg,
  recovery: recoverySvg,
  patches: patchesSvg,
  panel: panelSvg,
  modules: modulesSvg,
  cluster: clusterSvg,
  stop: stopSvg,
  docs: docsSvg,
  gamepad: gamepadSvg,
  layout: layoutSvg,
};

const stripSvgText = (svg: string): string => svg.replace(/<text\b[\s\S]*?<\/text>/g, "");

export const GRAPHIC_SVGS: Record<GraphicKind, string> = Object.fromEntries(
  Object.entries(RAW_GRAPHIC_SVGS).map(([kind, svg]) => [kind, stripSvgText(svg)]),
) as Record<GraphicKind, string>;

export type VariantOverlayId = "normal" | "discovery" | "offline";

export const VARIANT_OVERLAY_LABELS: Record<VariantOverlayId, string> = {
  normal: "Normal ISO: includes prebuilt Ojuny packages and needs the internet",
  discovery: "Discovery ISO: smaller, for networks with an existing nix-cache-discovery device",
  offline: "Offline ISO: installs the default system without the internet",
};

export const VARIANT_OVERLAY_SVGS: Record<VariantOverlayId, string> = {
  normal:
    `<svg class="ojuny-iw-overlay-svg" viewBox="0 0 64 64" role="img" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="var(--base01)" stroke="var(--base0d)" stroke-width="2"/><path d="M16 29a22 22 0 0 1 32 0M21 36a15 15 0 0 1 22 0M26 43a7 7 0 0 1 12 0" fill="none" stroke="var(--base0d)" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="49" r="3" fill="var(--base0d)"/></svg>`,
  discovery:
    `<svg class="ojuny-iw-overlay-svg" viewBox="0 0 64 64" role="img" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="var(--base01)" stroke="var(--base0d)" stroke-width="2"/><path d="M19 23a19 19 0 0 1 26 0M24 29a12 12 0 0 1 16 0" fill="none" stroke="var(--base0d)" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="34" r="2.6" fill="var(--base0d)"/><path d="M20 49l12 6 12-6" fill="none" stroke="var(--base0a)" stroke-width="2"/><circle cx="20" cy="49" r="3" fill="var(--base0a)"/><circle cx="32" cy="55" r="3" fill="var(--base0a)"/><circle cx="44" cy="49" r="3" fill="var(--base0a)"/></svg>`,
  offline:
    `<svg class="ojuny-iw-overlay-svg" viewBox="0 0 64 64" role="img" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="var(--base01)" stroke="var(--base08)" stroke-width="2"/><path d="M16 29a22 22 0 0 1 32 0M21 36a15 15 0 0 1 22 0M26 43a7 7 0 0 1 12 0" fill="none" stroke="var(--base08)" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="49" r="3" fill="var(--base08)"/><path d="M15 15l34 34" stroke="var(--base08)" stroke-width="4" stroke-linecap="round"/></svg>`,
};

export function variantOverlaySvg(id: VariantOverlayId): string {
  return VARIANT_OVERLAY_SVGS[id];
}

export function graphicSvg(kind: GraphicKind): string {
  return GRAPHIC_SVGS[kind];
}
