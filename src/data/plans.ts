// The IlvolAI plan catalogue, read once when the site is built.
//
// Prices, minutes, the Team seat minimum and which plans include RingCentral
// all come from the app's own catalogue (plan_limits in l0yaltee/ilvol, served
// by its public `plans` Edge Function): the same rows checkout charges from and
// the server enforces. Nothing here holds a number of its own, so the page
// cannot advertise a price the app does not charge. A price change in the app
// reaches the site on its next build.
//
// If the catalogue cannot be read, the build fails rather than publish prices
// it cannot confirm.

export const plansUrl = 'https://api.loyaltee.uz/functions/v1/plans';

/** One offered plan, as the `plans` function returns it. */
export interface CataloguePlan {
  plan: string;
  team: boolean;
  /** Monthly price in so'm, per seat on a team plan. 0 for free and PAYG. */
  price_uzs: number;
  /** Talk minutes a month, per seat on a team plan. Null on PAYG. */
  monthly_minutes: number | null;
  /** So'm per talk minute. Null unless PAYG. */
  payg_rate_uzs: number | null;
  /** Smallest PAYG top-up, in minutes. Null unless PAYG. */
  min_topup_minutes: number | null;
  /** Fewest seats a team plan is billed for. 1 on individual plans. */
  min_seats: number;
  /** Most members an organization may have on this plan; null when no cap. */
  max_members: number | null;
  ringcentral: boolean;
}

async function load(): Promise<CataloguePlan[]> {
  let res: Response;
  try {
    res = await fetch(plansUrl, { headers: { accept: 'application/json' } });
  } catch (e) {
    throw new Error(`Could not reach the plan catalogue at ${plansUrl}: ${(e as Error).message}`);
  }
  if (!res.ok) throw new Error(`The plan catalogue at ${plansUrl} answered ${res.status}.`);
  const body = (await res.json()) as { plans?: unknown };
  if (!Array.isArray(body.plans) || body.plans.length === 0) {
    throw new Error(`The plan catalogue at ${plansUrl} returned no plans.`);
  }
  return body.plans as CataloguePlan[];
}

export const catalogue: CataloguePlan[] = await load();

/** An offered plan by its id. Throws when the app no longer sells it, so copy about it cannot outlive it. */
export function plan(id: string): CataloguePlan {
  const p = catalogue.find((c) => c.plan === id);
  if (!p) throw new Error(`The plan catalogue does not offer "${id}". Update src/data/ilvol.ts to match.`);
  return p;
}
