export interface ThemeConfig {
  primaryColor: string;
  accentColor: string;
  paperColor: string;
  blockColor: string;
  highlightColor: string;
  tapeColor: string;
  badgeColor: string;
  chartColor: string;
  moodLabel: string;
  motif: string;
  imageKeyword: string;
  /** Layout composition: 'classic' | 'flipped' | 'editorial' | 'immersive' */
  layoutVariant: string;
}


export interface InfographicData {
  headlineLine1: string;
  headlineLine2: string;
  headlineLine3: string;
  headlineParagraph: string;
  eventLabel: string;
  storyTitle: string;
  point1: string;
  point1Highlight: string;
  point2: string;
  point2Highlight: string;
  point3: string;
  point3Highlight: string;
  outcomeText: string;
  outcomeHighlight: string;
  beigeBlockText: string;
  beigeBlockHighlight: string;
  blueTapeText: string;
  badgeText: string;
  sourceName: string;
  disclaimerText: string;
  themeConfig: ThemeConfig;
}
