/**
 * Layout presets for the InfographicCanvas.
 * Each preset defines absolute positions for every major element (1080×1350 canvas).
 * Gemini picks the variant via themeConfig.layoutVariant.
 */

export interface ElementLayout {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  width: number;
  height?: number;
  rotate?: number;
}

export interface LayoutPreset {
  label: string;
  /** "DID YOU neo?" badge + headline text block */
  headline: ElementLayout;
  /** Torn notebook card */
  notebook: ElementLayout;
  /** Background photo */
  photo: ElementLayout;
  /** Dark coloured overlay block */
  block: ElementLayout;
  /** Bottom data-viz area (chart + beige + tape + badge) */
  dataZone: ElementLayout;
  /** Beige/accent text block inside dataZone (relative to dataZone) */
  beigeBlock: { top: number; left: number; width: number; rotate: number };
  /** Chart inside dataZone (relative to dataZone) */
  chart: { top: number; right: number; width: number; height: number };
  /** Tape block inside dataZone (relative to dataZone) */
  tape: { bottom: number; left: number; maxWidth: number; rotate: number };
  /** Badge inside dataZone (relative to dataZone) */
  badge: { bottom: number; right: number; size: number; rotate: number };
  /** Header logo row */
  header: { top: number };
}

const LAYOUTS: Record<string, LayoutPreset> = {
  /**
   * CLASSIC — default Kotak layout
   * Notebook top-right, photo bottom-left, block bottom-left, chart bottom-right
   */
  classic: {
    label: 'Classic',
    header: { top: 48 },
    headline: { top: 176, left: 64, width: 480 },
    notebook: { top: 160, right: 40, width: 460, rotate: 2 },
    photo: { bottom: 112, left: 0, width: 600, height: 550 },
    block: { bottom: 200, left: 64, width: 400, rotate: -4 },
    dataZone: { bottom: 144, right: 48, width: 560, height: 400 },
    beigeBlock: { top: 16, left: 0, width: 280, rotate: 2 },
    chart: { top: 64, right: 0, width: 420, height: 300 },
    tape: { bottom: 8, left: 128, maxWidth: 320, rotate: -2 },
    badge: { bottom: 32, right: 24, size: 200, rotate: 15 },
  },

  /**
   * FLIPPED — mirror of classic
   * Notebook top-LEFT, photo bottom-RIGHT, block bottom-right, chart bottom-left
   */
  flipped: {
    label: 'Flipped',
    header: { top: 48 },
    headline: { top: 176, right: 64, width: 480 },
    notebook: { top: 160, left: 40, width: 460, rotate: -2 },
    photo: { bottom: 112, right: 0, width: 600, height: 550 },
    block: { bottom: 200, right: 64, width: 400, rotate: 4 },
    dataZone: { bottom: 144, left: 48, width: 560, height: 400 },
    beigeBlock: { top: 16, right: 0, width: 280, rotate: -2 },
    chart: { top: 64, left: 0, width: 420, height: 300 },
    tape: { bottom: 8, right: 128, maxWidth: 320, rotate: 2 },
    badge: { bottom: 32, left: 24, size: 200, rotate: -15 },
  },

  /**
   * EDITORIAL — large headline dominates top half
   * Full-width headline, notebook and chart split the lower half
   */
  editorial: {
    label: 'Editorial',
    header: { top: 48 },
    headline: { top: 160, left: 64, width: 650 },
    notebook: { top: 620, left: 40, width: 500, rotate: -1 },
    photo: { top: 140, right: 0, width: 420, height: 500 },
    block: { bottom: 160, right: 64, width: 380, rotate: 3 },
    dataZone: { bottom: 144, left: 40, width: 520, height: 360 },
    beigeBlock: { top: 8, left: 0, width: 260, rotate: 1 },
    chart: { top: 48, right: 0, width: 380, height: 260 },
    tape: { bottom: 8, left: 80, maxWidth: 300, rotate: -1 },
    badge: { bottom: 24, right: 16, size: 180, rotate: 12 },
  },

  /**
   * IMMERSIVE — photo fills left half, all content on right
   */
  immersive: {
    label: 'Immersive',
    header: { top: 48 },
    headline: { top: 500, left: 520, width: 500 },
    notebook: { top: 140, right: 40, width: 480, rotate: 1 },
    photo: { top: 0, left: 0, width: 500, height: 1250 },
    block: { bottom: 180, left: 440, width: 380, rotate: -3 },
    dataZone: { bottom: 144, right: 48, width: 500, height: 380 },
    beigeBlock: { top: 8, left: 0, width: 240, rotate: 2 },
    chart: { top: 48, right: 0, width: 380, height: 260 },
    tape: { bottom: 8, left: 60, maxWidth: 280, rotate: -2 },
    badge: { bottom: 24, right: 16, size: 180, rotate: 18 },
  },
};

export function getLayout(variant: string | undefined): LayoutPreset {
  if (!variant) return LAYOUTS.classic;
  const key = variant.toLowerCase().trim();
  return LAYOUTS[key] || LAYOUTS.classic;
}

export default LAYOUTS;
