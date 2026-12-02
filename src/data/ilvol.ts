// Facts and figures for the ilvolAI product page. The words are in src/i18n/;
// numbers live here once so every language shows the same plans and fields.

export type FieldId =
  | 'driverLocation' | 'pickupLocation' | 'pickupDateTime' | 'pickupType' | 'pickupWindow' | 'stops'
  | 'deliveryLocation' | 'deliveryDateTime' | 'deliveryType' | 'deliveryWindow' | 'commodity' | 'equipmentType'
  | 'rate' | 'miles' | 'deadheadMiles' | 'weight' | 'trailerInstructions' | 'additionalNotes';

export interface Field {
  id: FieldId;
  value: string;
  pct: string;
  tier: 'hi' | 'med' | 'lo';
  review: boolean;
}

// Same thresholds as the app: 80+ solid, 50–79 check, under 50 ask again
// (confidenceClass in src/app/lib/format.ts); under 70 gets the amber review bar
// (needsReview in src/services/templates.js). Values are what the app extracts
// from an English-speaking broker, so they stay in English in every language.
const field = (id: FieldId, value: string, c: number): Field => ({
  id,
  value,
  pct: `${c}%`,
  tier: c >= 80 ? 'hi' : c >= 50 ? 'med' : 'lo',
  review: c < 70,
});

// The main window lists filled fields in lane order (LANE_ORDER in the app's
// FieldCards.tsx): pickup, delivery, freight, then money. Empty ones fold away.
export const heroFields = [
  field('pickupLocation', 'Amarillo, TX', 98),
  field('pickupDateTime', 'Tue 6/24, 8:00 AM', 94),
  field('deliveryLocation', 'Tulsa, OK', 96),
  field('equipmentType', 'Reefer', 99),
  field('weight', '43,000 lbs', 95),
  field('rate', '$2.80/mi · $2,100', 89),
];

export const confFields = [
  field('deliveryDateTime', 'Thu 6/26, 6:00 AM', 91),
  field('deliveryWindow', 'FCFS 8am–5pm', 41),
  field('commodity', 'Frozen chicken', 87),
  field('additionalNotes', 'Lumpers required, no touch', 64),
];

// Every field the app fills in and lets you edit: the 18 in FIELD_DEFS of the app
// (src/app/lib/constants.ts) and the extraction prompt, in the app's order.
export const fieldIds: FieldId[] = [
  'driverLocation',
  'pickupLocation', 'pickupDateTime', 'pickupType', 'pickupWindow',
  'stops',
  'deliveryLocation', 'deliveryDateTime', 'deliveryType', 'deliveryWindow',
  'commodity', 'equipmentType',
  'rate', 'miles', 'deadheadMiles', 'weight',
  'trailerInstructions', 'additionalNotes',
];
export const fieldCount = fieldIds.length;
/** The hero mock's fold: every field the call has not filled yet ("+ N more fields"). */
export const heroMoreCount = fieldCount - heroFields.length;

export const team = [
  { i: 'AK', bg: 'var(--accent-500)' },
  { i: 'DS', bg: 'var(--accent-300)' },
  { i: 'MT', bg: 'var(--accent-400)' },
  // The darkest swatch takes light text: accent-ink on accent-600 is only 3.2:1.
  { i: '+4', bg: 'var(--accent-600)', fg: 'var(--fg)' },
];

// Names are in the dictionaries (features.accentNames), in this order.
export const accents = ['#995fff', '#10b981', '#14b8a6', '#0ea5e9', '#818cf8', '#f43f5e', '#f59e0b', '#94a3b8'] as const;

/** Talk minutes a month on the free plan, quoted in the hero and the download section too. */
export const freeMinutes = 60;

export type PlanId = 'free' | 'starter' | 'pro' | 'payg' | 'teamPro' | 'teamPayg';
export type PlanUnit = 'forever' | 'month' | 'minute' | 'seatMonth';
/** A feature line: a key of plans.features in the dictionaries, with its number if it takes one. */
export type PlanFeature = [
  key: 'minutesMonth' | 'minutesSeatPooled' | 'allFields' | 'packsFrom' | 'noCard' | 'noDailyLimit' | 'everyFeature'
    | 'noCommitment' | 'neverExpire' | 'unlimitedMembers' | 'adminConsole' | 'pooledBalance',
  n?: number,
];

export interface Plan {
  id: PlanId;
  /** In so'm. */
  price: number;
  unit: PlanUnit;
  features: PlanFeature[];
  /**
   * Drawn a little stronger, as the plan we point a newcomer to. Visual only:
   * no "Most popular" or similar claim goes on a plan without numbers behind
   * it (RON-105).
   */
  featured?: boolean;
}

export const soloPlans: Plan[] = [
  { id: 'free', price: 0, unit: 'forever', features: [['minutesMonth', freeMinutes], ['allFields', fieldCount], ['noCard']] },
  { id: 'starter', price: 49000, unit: 'month', features: [['minutesMonth', 250], ['noDailyLimit'], ['everyFeature']] },
  { id: 'pro', price: 99000, unit: 'month', features: [['minutesMonth', 500], ['noDailyLimit'], ['everyFeature']], featured: true },
  { id: 'payg', price: 250, unit: 'minute', features: [['noCommitment'], ['packsFrom', 30], ['neverExpire']] },
];

export const teamPlans: Plan[] = [
  { id: 'teamPro', price: 99000, unit: 'seatMonth', features: [['minutesSeatPooled', 500], ['noDailyLimit'], ['unlimitedMembers'], ['adminConsole']], featured: true },
  { id: 'teamPayg', price: 250, unit: 'minute', features: [['noCommitment'], ['pooledBalance'], ['unlimitedMembers']] },
];

const heights = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.95, 0.5, 0.8, 0.45, 0.65, 0.3, 0.5];
export const introBars = heights.map((h, i) => ({ h, d: (0.04 + i * 0.02).toFixed(3) }));
export const orbBars = [10, 18, 26, 34, 22, 38, 28, 20, 30, 16, 10].map((h, i) => ({ h, d: (i * 0.09).toFixed(2) }));
export const bigBars = [60, 120, 200, 140, 260, 180, 300, 160, 220, 110, 170, 70];
