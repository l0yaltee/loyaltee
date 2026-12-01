// Visual data for the Loyaltee company site. The words are in src/i18n/
// (loyaltee.*), in the same order as the lists here.

/** Which of the six flow stops (loyaltee.flow.stages) ilvolAI already covers. */
export const stageIlvol = [true, true, false, false, false, false];

const V = '#8338ec', H = '#d3a8ff', N = 'transparent';

/** Dot colour per ticker item (loyaltee.ticker). */
export const tickerColors = ['#995fff', H, V, H, V, H];

/** Pixel icon per principle (loyaltee.approach.principles). */
export const principlePixels = [
  [N, V, V, N, V, H, H, V, V, H, H, V, N, V, V, N],
  [V, N, N, N, V, V, N, N, V, V, V, H, V, V, N, N],
  [N, N, N, V, N, N, V, H, V, V, H, N, N, H, N, N],
];

export const bars = [10, 20, 30, 24, 34, 18, 10].map((h, i) => ({ h, d: (i * 0.1).toFixed(1) }));
