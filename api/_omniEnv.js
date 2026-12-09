// Resolves Omni secrets from server-side environment variables so the real
// API keys and embed secrets never live in the source or the client bundle.
//
// The client sends a non-secret sentinel ('env') for `apiKey` / `secret` plus
// the (non-secret) `vanityDomain`. We map the domain to the matching env var.
// A REAL value in the request body (e.g. the Config page's custom-site scan,
// where a user pastes their own key) always takes precedence.
//
// Env vars (set locally in .env and in the Vercel project):
//   OMNI_API_KEY / OMNI_EMBED_SECRET            → omni.demo.exploreomni.dev
//   SEATAC_OMNI_API_KEY / SEATAC_EMBED_SECRET   → trial.omniapp.co (default brand)
//   EDUCATION_*                                  → Education dashboard/app profiles
//   FLEET_OMNI_API_KEY / FLEET_EMBED_SECRET      → Custom Fleet ('fleet-console')
//   BEAMTREE_OMNI_API_KEY / BEAMTREE_EMBED_SECRET → Beamtree ('beamtree')
//   CBA_OMNI_API_KEY / CBA_EMBED_SECRET          → CommBank ('cba')
//   KERNEL_OMNI_API_KEY / KERNEL_EMBED_SECRET    → Kernel Fintech ('kernel')
//   ACENDA_OMNI_API_KEY / ACENDA_EMBED_SECRET    → Acenda Life ('acenda')
//   ROLLER_OMNI_API_KEY / ROLLER_EMBED_SECRET    → ROLLER ('roller')
//   WGI_OMNI_API_KEY / WGI_EMBED_SECRET          → Wealth Group India ('wgi')
//   ANGLE_OMNI_API_KEY / ANGLE_EMBED_SECRET      → Auto Dealer Finance ('angle')
//   EVENTSPACE_OMNI_API_KEY / EVENTSPACE_EMBED_SECRET → Event Space ('eventspace')
const SENTINELS = new Set(['', 'env', '__env__']);

function isSentinel(v) {
  return v == null || SENTINELS.has(String(v));
}

function hostOf(vanityDomain = '') {
  return String(vanityDomain).replace(/^https?:\/\//, '').replace(/\/+$/, '').toLowerCase();
}

export function resolveApiKey(body = {}) {
  if (!isSentinel(body.apiKey)) return body.apiKey;
  if (body.secretProfile === 'education-dashboard') return process.env.EDUCATION_OMNI_API_KEY || '';
  if (body.secretProfile === 'education-app') return process.env.EDUCATION_APP_OMNI_API_KEY || '';
  if (body.secretProfile === 'fleet-console') return process.env.FLEET_OMNI_API_KEY || '';
  if (body.secretProfile === 'beamtree') return process.env.BEAMTREE_OMNI_API_KEY || '';
  if (body.secretProfile === 'cba') return process.env.CBA_OMNI_API_KEY || '';
  if (body.secretProfile === 'kernel') return process.env.KERNEL_OMNI_API_KEY || '';
  if (body.secretProfile === 'acenda') return process.env.ACENDA_OMNI_API_KEY || '';
  if (body.secretProfile === 'roller') return process.env.ROLLER_OMNI_API_KEY || '';
  if (body.secretProfile === 'wgi') return process.env.WGI_OMNI_API_KEY || '';
  if (body.secretProfile === 'angle') return process.env.ANGLE_OMNI_API_KEY || '';
  if (body.secretProfile === 'eventspace') return process.env.EVENTSPACE_OMNI_API_KEY || '';
  const host = hostOf(body.vanityDomain);
  if (host.includes('trial.omniapp.co')) return process.env.SEATAC_OMNI_API_KEY || '';
  if (host.includes('exploreomni')) return process.env.OMNI_API_KEY || '';
  return process.env.OMNI_API_KEY || process.env.SEATAC_OMNI_API_KEY || '';
}

export function resolveEmbedSecret(body = {}) {
  if (!isSentinel(body.secret)) return body.secret;
  if (body.secretProfile === 'education-dashboard') return process.env.EDUCATION_EMBED_SECRET || '';
  if (body.secretProfile === 'education-app') return process.env.EDUCATION_APP_EMBED_SECRET || '';
  if (body.secretProfile === 'fleet-console') return process.env.FLEET_EMBED_SECRET || '';
  if (body.secretProfile === 'beamtree') return process.env.BEAMTREE_EMBED_SECRET || '';
  if (body.secretProfile === 'cba') return process.env.CBA_EMBED_SECRET || '';
  if (body.secretProfile === 'kernel') return process.env.KERNEL_EMBED_SECRET || '';
  if (body.secretProfile === 'acenda') return process.env.ACENDA_EMBED_SECRET || '';
  if (body.secretProfile === 'roller') return process.env.ROLLER_EMBED_SECRET || '';
  if (body.secretProfile === 'wgi') return process.env.WGI_EMBED_SECRET || '';
  if (body.secretProfile === 'angle') return process.env.ANGLE_EMBED_SECRET || '';
  if (body.secretProfile === 'eventspace') return process.env.EVENTSPACE_EMBED_SECRET || '';
  const host = hostOf(body.vanityDomain);
  if (host.includes('trial.omniapp.co')) return process.env.SEATAC_EMBED_SECRET || '';
  if (host.includes('exploreomni')) return process.env.OMNI_EMBED_SECRET || '';
  return process.env.OMNI_EMBED_SECRET || process.env.SEATAC_EMBED_SECRET || '';
}
