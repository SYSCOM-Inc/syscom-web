// Cloudflare Pages Function — POST /api/contact
//
// Sends the contact form to SYSCOM by email through Microsoft 365 (Graph sendMail), so a message reaches us
// even when the visitor has no email app set up. Before this, the form opened a mailto: link and showed
// "Message Sent" whether or not anything was sent (site audit, 2026-11-03).
//
// Settings (Cloudflare Pages > syscom-web > Settings > Variables and Secrets; ops/New-WebsiteContactApp.ps1
// in the syscom-agents repo creates the app and stores them):
//   M365_TENANT_ID, M365_CLIENT_ID, M365_CLIENT_SECRET  an Entra app with Mail.Send, which an Exchange
//                                                      application access policy limits to CONTACT_FROM
//   CONTACT_FROM  the mailbox it sends from (website@syscom.com)
//   CONTACT_TO    where messages go (default sales@syscom.com)
// Until they're set it answers 503 and the page falls back to the visitor's email app, as before.

const MAX = { name: 200, email: 254, company: 200, phone: 50, service: 120, message: 5000 };
const ALLOWED_ORIGINS = [
  /^https:\/\/(www\.)?syscom\.com$/,
  /^https:\/\/([a-z0-9-]+\.)?syscom-web\.pages\.dev$/,   // production and branch previews
];

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  if (origin && !ALLOWED_ORIGINS.some((re) => re.test(origin))) {
    return json({ error: 'Not allowed' }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }
  const f = {};
  for (const [key, limit] of Object.entries(MAX)) f[key] = String(body?.[key] ?? '').trim().slice(0, limit);

  // Hidden "website" field: people never see it, form-filling bots do. Pretend it worked.
  if (String(body?.website ?? '').trim()) return json({ ok: true }, 200);
  if (!f.name || !f.email || !f.message) return json({ error: 'Please fill in your name, email and message.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json({ error: 'Please check your email address.' }, 400);

  if (!env.M365_TENANT_ID || !env.M365_CLIENT_ID || !env.M365_CLIENT_SECRET || !env.CONTACT_FROM) {
    return json({ error: 'Sending is not set up yet' }, 503);
  }

  try {
    const token = await graphToken(env);
    const oneLine = (s) => s.replace(/[\r\n]+/g, ' ');
    const subject = `Website inquiry${f.service ? ` (${oneLine(f.service)})` : ''}: ${oneLine(f.name)}` +
      (f.company ? `, ${oneLine(f.company)}` : '');
    const text = [
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      `Organization: ${f.company || '-'}`,
      `Phone: ${f.phone || '-'}`,
      `Interested in: ${f.service || '-'}`,
      '',
      f.message,
      '',
      '-- Sent from the contact form on syscom.com. Reply to answer the sender directly.',
    ].join('\n');
    const res = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(env.CONTACT_FROM)}/sendMail`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: {
            subject: subject.slice(0, 250),
            body: { contentType: 'Text', content: text },
            toRecipients: [{ emailAddress: { address: env.CONTACT_TO || 'sales@syscom.com' } }],
            replyTo: [{ emailAddress: { address: f.email, name: f.name } }],
          },
          saveToSentItems: false,
        }),
      }
    );
    if (res.status !== 202) return json({ error: 'Sending failed' }, 502);
    return json({ ok: true }, 200);
  } catch {
    return json({ error: 'Sending failed' }, 502);
  }
}

async function graphToken(env) {
  const res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(env.M365_TENANT_ID)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env.M365_CLIENT_ID,
      client_secret: env.M365_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return (await res.json()).access_token;
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function onRequest() {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST, OPTIONS' } });
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
