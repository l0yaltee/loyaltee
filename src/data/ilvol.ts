// Facts and figures for the ilvolAI product page. The words are in src/i18n/;
// numbers live here once so every language shows the same plans and fields.

import { catalogue, plan, type CataloguePlan } from './plans';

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

// Prices, minutes, seat minimums and RingCentral come from the app's catalogue
// (./plans), read at build time; the words for each plan are in the dictionaries
// (plans.names, plans.features). Every plan the app offers needs an id here, and
// the build fails until it has one.
const planIds = {
  free: 'free', starter: 'starter', pro: 'pro', max: 'max', payg: 'payg', team_pro: 'teamPro', team_payg: 'teamPayg',
} as const;
type CatalogueId = keyof typeof planIds;
export type PlanId = (typeof planIds)[CatalogueId];

for (const c of catalogue) {
  if (!(c.plan in planIds)) throw new Error(`The app offers a plan this page has no words for: "${c.plan}". Add it to planIds in src/data/ilvol.ts and to plans.names in src/i18n/.`);
}

/** Talk minutes a month on the free plan, quoted in the hero and the download section too. */
export const freeMinutes = plan('free').monthly_minutes ?? 0;

export type PlanUnit = 'forever' | 'month' | 'minute' | 'seatMonth';
/** A feature line: a key of plans.features in the dictionaries, with its number if it takes one. */
export type PlanFeature = [
  key: 'minutesMonth' | 'minutesSeatShared' | 'billedSeats' | 'allFields' | 'noCard' | 'noDailyLimit' | 'ringCentral' | 'audioCapture'
    | 'noCommitment' | 'topupFrom' | 'topupAny' | 'neverExpire' | 'adminConsole' | 'officeBalance' | 'upToMembers',
  n?: number,
];

export interface Plan {
  id: PlanId;
  /** In so'm. */
  price: number;
  unit: PlanUnit;
  features: PlanFeature[];
  /** Where the button goes; the download section unless set. */
  href?: string;
  /**
   * Drawn a little stronger, as the plan we point a newcomer to. Visual only:
   * no "Most popular" or similar claim goes on a plan without numbers behind
   * it (RON-105).
   */
  featured?: boolean;
}

const capture = (p: CataloguePlan): PlanFeature => (p.ringcentral ? ['ringCentral'] : ['audioCapture']);
const members = (p: CataloguePlan): PlanFeature[] => (p.max_members ? [['upToMembers', p.max_members]] : []);

// In this order, skipping anything the app has stopped selling.
const planCards: Record<CatalogueId, (p: CataloguePlan) => Omit<Plan, 'id' | 'price' | 'unit'>> = {
  free: (p) => ({ features: [['minutesMonth', p.monthly_minutes ?? 0], ['allFields', fieldCount], ['noCard']] }),
  starter: (p) => ({ features: [['minutesMonth', p.monthly_minutes ?? 0], ['noDailyLimit'], capture(p)] }),
  pro: (p) => ({ features: [['minutesMonth', p.monthly_minutes ?? 0], ['noDailyLimit'], capture(p)], featured: true }),
  max: (p) => ({ features: [['minutesMonth', p.monthly_minutes ?? 0], ['noDailyLimit'], capture(p)] }),
  payg: (p) => ({ features: [['noCommitment'], p.min_topup_minutes ? ['topupFrom', p.min_topup_minutes] : ['topupAny'], ['neverExpire']] }),
  team_pro: (p) => ({
    features: [['minutesSeatShared', p.monthly_minutes ?? 0], ['billedSeats', p.min_seats], ['adminConsole'], ...(p.ringcentral ? [['ringCentral'] as PlanFeature] : []), ...members(p)],
    href: '#team',
    featured: true,
  }),
  team_payg: (p) => ({ features: [['noCommitment'], ['officeBalance'], ['adminConsole'], ...members(p)] }),
};

function card(id: CatalogueId): Plan {
  const p = plan(id);
  const payg = p.payg_rate_uzs != null;
  return {
    id: planIds[id],
    price: payg ? p.payg_rate_uzs! : p.price_uzs,
    unit: payg ? 'minute' : p.price_uzs === 0 ? 'forever' : p.team ? 'seatMonth' : 'month',
    ...planCards[id](p),
  };
}

const offered = (Object.keys(planCards) as CatalogueId[]).filter((id) => catalogue.some((c) => c.plan === id));
export const soloPlans: Plan[] = offered.filter((id) => !plan(id).team).map(card);
export const teamPlans: Plan[] = offered.filter((id) => plan(id).team).map(card);
/** The offered plans that include the RingCentral integration, in card order. */
export const ringCentralPlans: PlanId[] = offered.filter((id) => plan(id).ringcentral).map((id) => planIds[id]);

// The Team section (RON-141). Every figure is worked out from the catalogue.
const teamPro = plan('team_pro');
const pro = plan('pro');
const officeSeats = teamPro.min_seats;
const officePool = (teamPro.monthly_minutes ?? 0) * officeSeats;
// One busy dispatcher and the rest quieter, in round numbers that fill the pool.
const busy = Math.floor(officePool / 2 / 50) * 50;
const quiet = Math.floor((officePool - busy) / Math.max(1, officeSeats - 1));

export const teamOffer = {
  pricePerSeat: teamPro.price_uzs,
  minSeats: officeSeats,
  minutesPerSeat: teamPro.monthly_minutes ?? 0,
  ringcentral: teamPro.ringcentral,
  // The example office: the smallest Team bill.
  total: teamPro.price_uzs * officeSeats,
  pool: officePool,
  busy,
  quiet,
  // Only worth saying when it is true at the current numbers.
  busyOutgrowsPro: pro.monthly_minutes != null && busy > pro.monthly_minutes,
  proPrice: pro.price_uzs,
  proMinutes: pro.monthly_minutes ?? 0,
  proTotal: pro.price_uzs * officeSeats,
  proRingcentral: pro.ringcentral,
};

const heights = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.95, 0.5, 0.8, 0.45, 0.65, 0.3, 0.5];
export const introBars = heights.map((h, i) => ({ h, d: (0.04 + i * 0.02).toFixed(3) }));
export const orbBars = [10, 18, 26, 34, 22, 38, 28, 20, 30, 16, 10].map((h, i) => ({ h, d: (i * 0.09).toFixed(2) }));
export const bigBars = [60, 120, 200, 140, 260, 180, 300, 160, 220, 110, 170, 70];
