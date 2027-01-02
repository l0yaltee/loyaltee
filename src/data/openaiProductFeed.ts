import { catalogue } from './plans';

/** OpenAI Agentic Commerce file-upload feed (Stable schema). */
export interface OpenAIProduct {
  item_id: string;
  title: string;
  description: string;
  url: string;
  brand: string;
  seller_name: string;
  seller_url: string;
  image_url: string;
  availability: 'in_stock';
  price: string;
  target_countries: string[];
  store_country: string;
  is_digital?: boolean;
}

const site = 'https://loyaltee.uz';
const products = [
  {
    id: 'starter', title: 'IlvolAI Starter', pricePlan: 'starter',
    description: 'IlvolAI is Windows desktop software for freight dispatchers. It listens to broker calls, extracts load details such as pickup, delivery, rate and weight in real time, and prepares a driver-ready load message. Starter includes 300 talk minutes per month.',
  },
  {
    id: 'pro', title: 'IlvolAI Pro', pricePlan: 'pro',
    description: 'IlvolAI is Windows desktop software for freight dispatchers. It listens to broker calls, extracts load details in real time and prepares driver-ready load messages. Pro includes 750 talk minutes per month and RingCentral integration.',
  },
  {
    id: 'max', title: 'IlvolAI Max', pricePlan: 'max',
    description: 'IlvolAI is Windows desktop software for freight dispatchers. It listens to broker calls, extracts load details in real time and prepares driver-ready load messages. Max includes 1,800 talk minutes per month and RingCentral integration.',
  },
  {
    id: 'team-pro', title: 'IlvolAI Team Pro', pricePlan: 'team_pro',
    description: 'IlvolAI Team Pro is a shared monthly subscription for freight-dispatch offices. It includes 750 talk minutes per seat per month, a shared office minutes pool, team administration and RingCentral integration. Minimum billing is three seats.',
  },
] as const;

function required(name: string, value: string | undefined): string {
  const result = value?.trim();
  if (!result) throw new Error(`Missing ${name}. Configure the OpenAI feed only after confirming the market and currency with OpenAI.`);
  return result;
}

/**
 * UZS is the app's source currency. The feed must use the currency agreed with
 * OpenAI; do not silently convert or relabel prices. This implementation only
 * emits UZS prices and requires explicit market configuration.
 */
export function buildOpenAIProductFeed(env: Record<string, string | undefined> = import.meta.env): OpenAIProduct[] {
  const currency = required('OPENAI_COMMERCE_CURRENCY', env.OPENAI_COMMERCE_CURRENCY).toUpperCase();
  if (currency !== 'UZS') {
    throw new Error('IlvolAI catalogue prices are in UZS. Currency conversion is intentionally not inferred; update the pricing source before using another feed currency.');
  }

  const targetCountries = required('OPENAI_COMMERCE_TARGET_COUNTRIES', env.OPENAI_COMMERCE_TARGET_COUNTRIES)
    .split(',').map((country) => country.trim().toUpperCase()).filter(Boolean);
  const storeCountry = required('OPENAI_COMMERCE_STORE_COUNTRY', env.OPENAI_COMMERCE_STORE_COUNTRY).toUpperCase();
  if (!targetCountries.length || !targetCountries.includes(storeCountry)) {
    throw new Error('OPENAI_COMMERCE_STORE_COUNTRY must be included in OPENAI_COMMERCE_TARGET_COUNTRIES.');
  }

  const sellerName = 'Loyaltee';
  const digitalEnabled = env.OPENAI_COMMERCE_DIGITAL_ENABLED === 'true';
  const byId = new Map(catalogue.map((plan) => [plan.plan, plan]));

  return products.map((product) => {
    const plan = byId.get(product.pricePlan);
    if (!plan) throw new Error(`Missing catalogue plan: ${product.pricePlan}`);
    // Team Pro is billed for at least the catalogue's minimum number of seats.
    const amount = plan.price_uzs * (plan.team ? plan.min_seats : 1);
    if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error(`Invalid payable price for ${product.id}`);

    return {
      item_id: `ILVOL-${product.id.toUpperCase()}`,
      title: product.title,
      description: product.description,
      url: `${site}/ilvol#plans`,
      brand: 'IlvolAI',
      seller_name: sellerName,
      seller_url: site,
      image_url: `${site}/ilvol-og.jpg`,
      availability: 'in_stock',
      price: `${amount} UZS`,
      target_countries: targetCountries,
      store_country: storeCountry,
      ...(digitalEnabled ? { is_digital: true } : {}),
    };
  });
}
