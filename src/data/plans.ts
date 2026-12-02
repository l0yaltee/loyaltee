// The IlvolAI plan catalogue, read once when the site is built.
//
// Prices, minutes, the Team seat minimum and which plans include RingCentral
// come from the app's own catalogue (plan_limits in l0yaltee/ilvol, served by
// its public `plans` Edge Function): the same rows checkout charges from and
// the server enforces. A price change in the app reaches the site on its next
// build.
//
// When the live catalogue cannot be used (unreachable, slow, an error status,
// a malformed row, or a plan the page shows is missing), the build logs a
// warning and falls back to plans.snapshot.json, a copy of the catalogue kept
// in this repo. Set PLANS_STRICT=1 to make that a build error instead, e.g. on
// the production deploy once the endpoint is public.

import snapshot from './plans.snapshot.json';

export const plansUrl = 'https://api.loyaltee.uz/functions/v1/plans';
const snapshotPath = 'src/data/plans.snapshot.json';

/** The plans the page shows, by their id in the app's catalogue, in page order. */
export const usedPlans = ['free', 'starter', 'pro', 'max', 'payg', 'team_pro', 'team_payg'] as const;
export type CatalogueId = (typeof usedPlans)[number];

/** One offered plan, as the `plans` function returns it. */
export interface CataloguePlan {
  plan: CatalogueId;
  team: boolean;
  /** Monthly price in so'm, per seat on a team plan. 0 for free and PAYG. */
  price_uzs: number;
  /** Talk minutes a month, per seat on a team plan. Null on PAYG. */
  monthly_minutes: number | null;
  /** So'm per talk minute. Null unless PAYG. */
  payg_rate_uzs: number | null;
  /** Smallest PAYG top-up, in minutes. Null when there is no minimum, or not PAYG. */
  min_topup_minutes: number | null;
  /** Fewest seats a team plan is billed for. 1 on individual plans. */
  min_seats: number;
  /** Most members an organization may have on this plan; null when no cap. */
  max_members: number | null;
  ringcentral: boolean;
}

const isCount = (v: unknown) => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const isCountOrNull = (v: unknown) => v === null || isCount(v);

/** What is wrong with one row, or null when the page can use it. */
function rowProblem(row: unknown): string | null {
  if (typeof row !== 'object' || row === null) return 'is not an object';
  const r = row as Record<string, unknown>;
  if (typeof r.plan !== 'string' || !r.plan) return 'has no "plan" id';
  const bad = (field: string, want: string) => `"${r.plan}" has ${field} = ${JSON.stringify(r[field])}, expected ${want}`;
  if (typeof r.team !== 'boolean') return bad('team', 'true or false');
  if (!isCount(r.price_uzs)) return bad('price_uzs', 'a whole number of so\'m');
  if (!isCountOrNull(r.monthly_minutes)) return bad('monthly_minutes', 'a whole number or null');
  if (!isCountOrNull(r.payg_rate_uzs)) return bad('payg_rate_uzs', 'a whole number or null');
  if (!isCountOrNull(r.min_topup_minutes)) return bad('min_topup_minutes', 'a whole number or null');
  if (!isCount(r.min_seats) || (r.min_seats as number) < 1) return bad('min_seats', 'a whole number of at least 1');
  if (!isCountOrNull(r.max_members)) return bad('max_members', 'a whole number or null');
  if (typeof r.ringcentral !== 'boolean') return bad('ringcentral', 'true or false');
  if (r.monthly_minutes === null && r.payg_rate_uzs === null) return `"${r.plan}" has neither monthly_minutes nor payg_rate_uzs`;
  return null;
}

/**
 * Checks a catalogue body ({ plans: [...] }) and returns the plans the page
 * shows, in page order. A plan the page has no words for is skipped with a
 * warning; a malformed row, or a missing plan the page shows, throws.
 */
function parse(body: unknown, source: string): CataloguePlan[] {
  const rows = (body as { plans?: unknown } | null)?.plans;
  if (!Array.isArray(rows) || rows.length === 0) throw new Error(`${source} returned no plans`);
  const known: CataloguePlan[] = [];
  for (const row of rows) {
    const problem = rowProblem(row);
    if (problem) throw new Error(`${source}: ${problem}`);
    const p = row as CataloguePlan;
    if (!(usedPlans as readonly string[]).includes(p.plan)) {
      console.warn(`[plans] ${source} offers a plan this site has no words for: "${p.plan}". It is left off the page; add it to src/data/ilvol.ts and src/i18n/ to show it.`);
      continue;
    }
    if (!known.some((k) => k.plan === p.plan)) known.push(p);
  }
  const missing = usedPlans.filter((id) => !known.some((k) => k.plan === id));
  if (missing.length) throw new Error(`${source} does not offer ${missing.map((id) => `"${id}"`).join(', ')}, which the page shows`);
  return usedPlans.map((id) => known.find((k) => k.plan === id)!);
}

const describe = (e: unknown): string => {
  if (!(e instanceof Error)) return String(e);
  const cause = e.cause instanceof Error ? `: ${e.cause.message}` : '';
  return `${e.message}${cause}`;
};

async function load(): Promise<CataloguePlan[]> {
  const strict = ['1', 'true'].includes(String(import.meta.env.PLANS_STRICT ?? '').toLowerCase());
  try {
    const res = await fetch(plansUrl, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parse(await res.json(), plansUrl);
  } catch (e) {
    const why = describe(e);
    if (strict) throw new Error(`Could not use the plan catalogue at ${plansUrl} (${why}). PLANS_STRICT=1 is set, so the build stops here.`);
    console.warn(
      `[plans] Could not use the live plan catalogue at ${plansUrl} (${why}). ` +
      `Building with the committed copy in ${snapshotPath} instead, so prices may be out of date. ` +
      'Set PLANS_STRICT=1 to make this an error.',
    );
    // A broken snapshot is a mistake in this repo, so it does fail the build.
    return parse(snapshot, snapshotPath);
  }
}

export const catalogue: CataloguePlan[] = await load();

/** A plan the page shows, by its catalogue id. Always there: load() checks every id in usedPlans. */
export const plan = (id: CatalogueId): CataloguePlan => catalogue.find((c) => c.plan === id)!;
