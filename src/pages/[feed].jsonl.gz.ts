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
  const jsonl = rows.map((row) => JSON.stringify(row)).join('\n') + '\n';
  const compressed = new Blob([jsonl]).stream().pipeThrough(new CompressionStream('gzip'));

  return new Response(compressed, {
    headers: {
      'Content-Type': 'application/gzip',
      'Content-Disposition': 'attachment; filename="openai-products.jsonl.gz"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
