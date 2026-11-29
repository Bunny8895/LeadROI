// Razorpay webhook -> Meta Conversions API Purchase.
// Deployed as a Vercel serverless function at  https://<project>.vercel.app/api/razorpay
//
// Required environment variables (set in Vercel, never commit them):
//   RAZORPAY_WEBHOOK_SECRET  the secret typed when creating the webhook in Razorpay
//   META_PIXEL_ID            1544394453870934
//   META_CAPI_TOKEN          Conversions API access token from Events Manager
// Optional:
//   META_TEST_EVENT_CODE     e.g. TEST12345, to see events under "Test events" while checking
//   ALLOWED_AMOUNTS          comma list of rupee prices to report (default 149,287,487,987)
//   EVENT_SOURCE_URL         default https://leadroi.in/PropertyKit/success

import crypto from 'node:crypto';

const GRAPH_VERSION = 'v21.0';

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

export function verifySignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function normEmail(e) {
  e = String(e || '').trim().toLowerCase();
  return e.includes('@') && !e.endsWith('@razorpay.com') ? e : '';
}

export function normPhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.length === 10) d = '91' + d;           // Indian mobile without country code
  if (d.length === 11 && d.startsWith('0')) d = '91' + d.slice(1);
  return d.length >= 11 ? d : '';
}

export function buildEvent(payment, env = process.env) {
  const value = Math.round(Number(payment.amount)) / 100; // paise -> rupees
  const user_data = { country: [sha256('in')] };
  const em = normEmail(payment.email);
  const ph = normPhone(payment.contact);
  if (em) user_data.em = [sha256(em)];
  if (ph) user_data.ph = [sha256(ph)];
  return {
    event_name: 'Purchase',
    event_time: Number(payment.created_at) || Math.floor(Date.now() / 1000),
    event_id: payment.id,                      // same id the success page uses as Pixel eventID
    action_source: 'website',
    event_source_url: env.EVENT_SOURCE_URL || 'https://leadroi.in/PropertyKit/success',
    user_data,
    custom_data: {
      value,
      currency: 'INR',
      content_name: 'PropertyKit Lifetime Access',
      content_type: 'product',
      order_id: payment.id,
    },
  };
}

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(request) {
  const env = process.env;
  const raw = await request.text();

  if (!verifySignature(raw, request.headers.get('x-razorpay-signature'), env.RAZORPAY_WEBHOOK_SECRET)) {
    return json(401, { ok: false, error: 'bad signature' });
  }

  let body;
  try { body = JSON.parse(raw); } catch { return json(400, { ok: false, error: 'bad json' }); }

  if (body.event !== 'payment.captured') return json(200, { ok: true, skipped: body.event });

  const payment = body?.payload?.payment?.entity;
  if (!payment?.id || payment.status !== 'captured') return json(200, { ok: true, skipped: 'not captured' });
  if (payment.currency !== 'INR') return json(200, { ok: true, skipped: 'currency ' + payment.currency });

  const allowed = String(env.ALLOWED_AMOUNTS || '149,287,487,987').split(',').map((x) => Number(x.trim()) * 100);
  if (!allowed.includes(Number(payment.amount))) {
    return json(200, { ok: true, skipped: 'amount ' + payment.amount + ' is not a PropertyKit price' });
  }

  if (!env.META_PIXEL_ID || !env.META_CAPI_TOKEN) return json(500, { ok: false, error: 'Meta env vars missing' });

  const payload = { data: [buildEvent(payment, env)] };
  if (env.META_TEST_EVENT_CODE) payload.test_event_code = env.META_TEST_EVENT_CODE;

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${env.META_PIXEL_ID}/events?access_token=${encodeURIComponent(env.META_CAPI_TOKEN)}`;
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
  const out = await res.json().catch(() => ({}));

  if (!res.ok) {
    console.error('Meta CAPI error', res.status, JSON.stringify(out));
    return json(502, { ok: false, meta: out }); // non-2xx makes Razorpay retry later
  }
  console.log('Purchase sent', payment.id, payment.amount / 100, JSON.stringify(out));
  return json(200, { ok: true, payment_id: payment.id, value: payment.amount / 100, meta: out });
}

export function GET() {
  return json(200, { ok: true, service: 'propertykit razorpay webhook' });
}
