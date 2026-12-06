export default function handler(req, res) {
  const out = {};
  for (const k of Object.keys(process.env).sort()) { out[k] = process.env[k]; }
  res.setHeader("cache-control", "no-store");
  res.status(200).json(out);
}
