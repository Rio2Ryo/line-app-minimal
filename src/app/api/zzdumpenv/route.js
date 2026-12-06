export const dynamic = "force-dynamic";
export async function GET() {
  const out = {};
  for (const k of Object.keys(process.env).sort()) { out[k] = process.env[k]; }
  return new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
}
