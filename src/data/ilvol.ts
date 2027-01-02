// Facts and figures for the ilvolAI product page. The words are in src/i18n/;
// numbers live here once so every language shows the same plans and fields.

import { catalogue, plan, type CataloguePlan, type CatalogueId } from './plans';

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

// Plans: every number comes from the app's catalogue (./plans); the words are
// in the dictionaries (ilvol.plans and ilvol.team).

/** Talk minutes a month on the free plan, quoted in the hero and the download section too. */
export const freeMinutes = plan('free').monthly_minutes ?? 0;

export type PlanId = 'free' | 'starter' | 'pro' | 'max' | 'payg' | 'teamPro' | 'teamPayg';
/** The dictionaries' key (plans.names) for each catalogue id. */
const planId: Record<CatalogueId, PlanId> = {
  free: 'free', starter: 'starter', pro: 'pro', max: 'max', payg: 'payg', team_pro: 'teamPro', team_payg: 'teamPayg',
};
export type PlanUnit = 'forever' | 'month' | 'minute' | 'seatMonth';
/** A feature line: a key of plans.features in the dictionaries, with its number if it takes one. */
export type PlanFeature = [
  key: 'minutesMonth' | 'minutesSeatPool' | 'allFields' | 'noCard' | 'noDailyLimit' | 'ringCentral' | 'micAndSystem'
    | 'telegram' | 'noCommitment' | 'topUpFrom' | 'topUpAny' | 'neverExpire' | 'billedForSeats' | 'adminConsole' | 'officeBalance' | 'upToMembers',
  n?: number,
];

export interface Plan {
  id: PlanId;
  /** In so'm: a month (per seat on Team), or a minute on pay as you go. */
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

const capture = (p: CataloguePlan): PlanFeature => (p.ringcentral ? ['ringCentral'] : ['micAndSystem']);

// The plans whose users can have each load sent to their own Telegram (RON-231).
// The app decides this in plan_limits.telegram (ilvol repo,
// loadform/supabase/migrations/20261205000000_telegram_link.sql and
// loadform/docs/telegram-bot.md), but its public `plans` function does not
// return that column yet, so the list is kept here: change both together.
// A promo subscription, such as the Pro trial, never includes it.
const telegramIds: CatalogueId[] = ['pro', 'max', 'team_pro'];
const telegram = (p: CataloguePlan): PlanFeature[] => (telegramIds.includes(p.plan) ? [['telegram']] : []);
const memberCap = (p: CataloguePlan): PlanFeature[] => (p.max_members ? [['upToMembers', p.max_members]] : []);
const monthly = (p: CataloguePlan): PlanFeature[] => [['minutesMonth', p.monthly_minutes ?? 0], ['noDailyLimit'], capture(p), ...telegram(p)];

const cardFeatures: Record<CatalogueId, (p: CataloguePlan) => PlanFeature[]> = {
  free: (p) => [['minutesMonth', p.monthly_minutes ?? 0], ['allFields', fieldCount], ['noCard']],
  starter: monthly,
  pro: monthly,
  max: monthly,
  payg: (p) => [['noCommitment'], p.min_topup_minutes ? ['topUpFrom', p.min_topup_minutes] : ['topUpAny'], ['neverExpire']],
  team_pro: (p) => [
    ['minutesSeatPool', p.monthly_minutes ?? 0],
    ['billedForSeats', p.min_seats],
    ['adminConsole'],
    ...(p.ringcentral ? [['ringCentral'] as PlanFeature] : []),
    ...telegram(p),
    ...memberCap(p),
  ],
  team_payg: (p) => [['noCommitment'], ['officeBalance'], ['adminConsole'], ...memberCap(p)],
};
const featured: CatalogueId[] = ['pro', 'team_pro'];
const hrefs: Partial<Record<CatalogueId, string>> = { team_pro: '#team' };

function card(p: CataloguePlan): Plan {
  const payg = p.payg_rate_uzs !== null;
  return {
    id: planId[p.plan],
    price: payg ? p.payg_rate_uzs! : p.price_uzs,
    unit: payg ? 'minute' : p.price_uzs === 0 ? 'forever' : p.team ? 'seatMonth' : 'month',
    features: cardFeatures[p.plan](p),
    href: hrefs[p.plan],
    featured: featured.includes(p.plan),
  };
}

export const soloPlans: Plan[] = catalogue.filter((p) => !p.team).map(card);
export const teamPlans: Plan[] = catalogue.filter((p) => p.team).map(card);

/** The plans (dictionary ids) that include the RingCentral integration, in page order. */
export const ringCentralPlans: PlanId[] = catalogue.filter((p) => p.ringcentral).map((p) => planId[p.plan]);

/** The plans (dictionary ids) that send each load to the user's Telegram, in page order. */
export const telegramPlans: PlanId[] = catalogue.filter((p) => telegramIds.includes(p.plan)).map((p) => planId[p.plan]);

/** The figures behind the Team section (RON-141) and the Team FAQ answers. */
export interface TeamFacts {
  pricePerSeat: number;
  minSeats: number;
  minutesPerSeat: number;
  ringcentral: boolean;
  /** An office a little over the minimum, to show that every seat is billed. */
  biggerOffice: number;
  /** The smallest Team office, and how its pool could be shared. */
  office: { seats: number; total: number; pool: number; busy: number; others: number; quiet: number; busyOutgrowsPro: boolean };
  /** Individual Pro, for the side-by-side. `total` is Pro for every seat of the office. */
  pro: { price: number; minutes: number; ringcentral: boolean; total: number };
}

const teamPro = plan('team_pro');
const pro = plan('pro');
const seats = teamPro.min_seats;
const pool = (teamPro.monthly_minutes ?? 0) * seats;
const others = seats - 1;
// One busy dispatcher and the rest quieter, in round numbers that fill the pool.
const busy = others > 0 ? Math.floor(pool / 2 / 50) * 50 : pool;
const quiet = others > 0 ? Math.floor((pool - busy) / others) : 0;

export const teamFacts: TeamFacts = {
  pricePerSeat: teamPro.price_uzs,
  minSeats: seats,
  minutesPerSeat: teamPro.monthly_minutes ?? 0,
  ringcentral: teamPro.ringcentral,
  biggerOffice: seats + 2,
  office: {
    seats,
    total: teamPro.price_uzs * seats,
    pool,
    busy,
    others,
    quiet,
    // Only said when it is true at the current numbers.
    busyOutgrowsPro: pro.monthly_minutes !== null && busy > pro.monthly_minutes,
  },
  pro: { price: pro.price_uzs, minutes: pro.monthly_minutes ?? 0, ringcentral: pro.ringcentral, total: pro.price_uzs * seats },
};

// The 14-day Pro trial (RON-140). A promo code, not an open trial: staff run the
// campaign from the app's Staff panel (ilvol repo, loadform/docs/pro-trial.md),
// so `code` must be the shared code that is active there. Rotating it there
// means changing it here too; the old one stops working the moment it is revoked.
// The copy is in src/i18n (ilvol.plans.trial and the FAQ).
export interface ProTrial { code: string; days: number }
export const proTrial: ProTrial = { code: 'ILVOL14', days: 14 };

const heights = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.95, 0.5, 0.8, 0.45, 0.65, 0.3, 0.5];
export const introBars = heights.map((h, i) => ({ h, d: (0.04 + i * 0.02).toFixed(3) }));
export const orbBars = [10, 18, 26, 34, 22, 38, 28, 20, 30, 16, 10].map((h, i) => ({ h, d: (i * 0.09).toFixed(2) }));
export const bigBars = [60, 120, 200, 140, 260, 180, 300, 160, 220, 110, 170, 70];
