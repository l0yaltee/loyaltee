import { buildOpenAIProductFeed } from '../data/openaiProductFeed';

// Only emit the public feed route when the integration's market and currency
// have been explicitly configured. An unconfigured static site gets no file.
export const prerender = true;

export function getStaticPaths() {
  try {
    buildOpenAIProductFeed();
    return [{ params: { feed: 'openai-products' } }];
  } catch {
    return [];
  }
}

export function GET() {
  const rows = buildOpenAIProductFeed();
  const body = rows.map((row) => JSON.stringify(row)).join('\n') + '\n';
  return new Response(body, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
