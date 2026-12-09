import type { APIRoute } from 'astro';
import { buildKnowledge } from '../lib/knowledge';

export const GET: APIRoute = () => {
  const chunks = buildKnowledge();
  return new Response(
    JSON.stringify({ version: new Date().toISOString(), count: chunks.length, chunks }, null, 2),
    { headers: { 'Content-Type': 'application/json' } },
  );
};