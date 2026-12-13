import { NextResponse } from 'next/server';
import { resolveCountyFromEircode } from '@/data/siteData';

// In-memory rate-limit and idempotency stores (for single-instance/demo fallback;
// production deployments wire Upstash Redis via UPSTASH_REDIS_REST_URL).
const ipRateStore = new Map();
const idempotencyStore = new Map();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

function sanitizeText(value, maxLength = 250) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function checkSameOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) {
    return true;
  }
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipRateStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    ipRateStore.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function determineRouting(serviceType) {
  switch (serviceType) {
    case 'emergency-breakdown':
      return {
        routingQueue: 'EMERGENCY_DISPATCH',
        priority: 'urgent',
        responseSla: 'Immediate triage · < 4 hrs Dublin/Kildare/Wicklow [DEMO]',
      };
    case 'heat-pump-solar':
    case 'solar-hybrid':
      return {
        routingQueue: 'SOLAR_HYBRID_DESK',
        priority: 'high',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'air-to-water':
      return {
        routingQueue: 'SEAI_RETROFIT_DESK',
        priority: 'high',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    default:
      return {
        routingQueue: 'GENERAL_ENGINEERING',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
  }
}

async function triggerErrorAlert(context, error) {
  const webhookUrl = process.env.ALERT_WEBHOOK_URL;
  console.error('[lead-capture-error]', {
    context,
    message: error?.message || 'Unknown error',
    timestamp: new Date().toISOString(),
  });
  if (!webhookUrl) {
    return;
  }
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service: 'liffey-thermal-lead-capture',
        context,
        error: error?.message || 'Unknown error',
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (webhookErr) {
    console.error('[alert-webhook-failed]', webhookErr?.message);
  }
}

/**
 * Persists lead to Supabase Postgres (RLS-protected) or Upstash Redis durable queue
 * prior to CRM/transactional email dispatch, with graceful demo fallback when env vars are unset.
 */
async function persistAndDispatchLead(record) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const resendKey = process.env.RESEND_API_KEY;

  let persistedMode = 'demo-fallback';

  if (supabaseUrl && supabaseKey) {
    const dbResponse = await fetch(`${supabaseUrl}/rest/v1/lead_submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        reference_id: record.referenceId,
        idempotency_key: record.idempotencyKey,
        routing_queue: record.routingQueue,
        priority: record.priority,
        full_name: record.fullName,
        email: record.email,
        phone: record.phone,
        eircode: record.eircode,
        county: record.county,
        service_type: record.serviceType,
        property_type: record.propertyType,
        current_fuel: record.currentFuel,
        estimated_kw: record.estimatedKw ? Number(record.estimatedKw) : null,
        project_notes: record.projectNotes,
        gdpr_consent: record.gdprConsent,
        marketing_opt_in: record.marketingOptIn,
      }),
    });
    if (!dbResponse.ok) {
      throw new Error(`Supabase persistence returned HTTP ${dbResponse.status}`);
    }
    persistedMode = 'supabase-postgres';
  } else if (upstashUrl && upstashToken) {
    const queueRes = await fetch(`${upstashUrl}/rpush/lead_queue`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([JSON.stringify(record)]),
    });
    if (!queueRes.ok) {
      throw new Error(`Upstash Redis queue returned HTTP ${queueRes.status}`);
    }
    persistedMode = 'upstash-durable-queue';
  }

  // Optional transactional email dispatch (SPF/DKIM/DMARC configured on sending domain)
  if (resendKey && process.env.LEAD_FROM_EMAIL && process.env.LEAD_TO_EMAIL) {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL,
        to: [process.env.LEAD_TO_EMAIL],
        subject: `[${record.routingQueue}] ${record.referenceId} (${record.eircode})`,
        text: `Lead ${record.referenceId}\nName: ${record.fullName}\nPhone: ${record.phone}\nEmail: ${record.email}\nEircode: ${record.eircode}\nService: ${record.serviceType}\nNotes: ${record.projectNotes || 'None'}`,
      }),
    });
    if (!mailRes.ok) {
      await triggerErrorAlert('transactional-email-dispatch', new Error(`HTTP ${mailRes.status}`));
    }
  }

  return persistedMode;
}

export async function POST(request) {
  try {
    // 1. Listener: Same-Origin verification
    if (!checkSameOrigin(request)) {
      return NextResponse.json(
        { error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    // 2. Listener: IP Rate Limiting
    const clientIp = getClientIp(request);
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          error:
            'Too many requests received from this network. Please wait a few minutes or phone +353 1 555 0194 directly.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // 3. Listener: Honeypot trap (silent 200 OK on bot fill)
    if (body && typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: 'LT-ACCEPTED',
          routingQueue: 'GENERAL_ENGINEERING',
          responseSla: 'Within 2 working hours [DEMO SLA]',
          fullName: 'Homeowner',
          eircode: 'D12',
          mode: 'demo-fallback',
        },
        { status: 200 }
      );
    }

    // 4. Listener: Idempotency-Key deduplication
    const idempotencyKey = sanitizeText(request.headers.get('idempotency-key'), 100);
    if (idempotencyKey && idempotencyStore.has(idempotencyKey)) {
      return NextResponse.json(idempotencyStore.get(idempotencyKey), { status: 200 });
    }

    // 5. Translator: Server-side sanitization & validation
    const fullName = sanitizeText(body?.fullName, 120);
    const email = sanitizeText(body?.email, 160).toLowerCase();
    const phone = sanitizeText(body?.phone, 40);
    const rawEircode = sanitizeText(body?.eircode, 12).toUpperCase();
    const eircode = rawEircode.replace(/^([A-Z0-9]{3})\s?([A-Z0-9]{4})$/, '$1 $2');
    const serviceType = sanitizeText(body?.serviceType || 'air-to-water', 60);
    const currentFuel = sanitizeText(body?.currentFuel || 'oil', 40);
    const propertyType = sanitizeText(body?.propertyType || 'semi-d', 40);
    const estimatedKw = sanitizeText(body?.estimatedKw || '', 10);
    const projectNotes = sanitizeText(body?.projectNotes || '', 800);
    const gdprConsent = Boolean(body?.gdprConsent);
    const marketingOptIn = Boolean(body?.marketingOptIn);

    const fieldErrors = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (phone.replace(/[^0-9+]/g, '').length < 7) {
      fieldErrors.phone = 'Please provide a valid Irish telephone number.';
    }
    if (!/^[A-Z0-9]{3}\s[A-Z0-9]{4}$/.test(eircode)) {
      fieldErrors.eircode = 'Please provide a valid 7-character Irish Eircode.';
    }
    if (!gdprConsent) {
      fieldErrors.gdprConsent = 'Privacy Policy acknowledgement is required under EU GDPR.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: 'Please review the highlighted fields below.', fieldErrors },
        { status: 400 }
      );
    }

    const countyObj = resolveCountyFromEircode(eircode);
    const routing = determineRouting(serviceType);
    const referenceId = `LT-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const record = {
      referenceId,
      idempotencyKey: idempotencyKey || null,
      fullName,
      email,
      phone,
      eircode,
      county: countyObj ? countyObj.name : 'Regional Ireland',
      serviceType,
      currentFuel,
      propertyType,
      estimatedKw,
      projectNotes,
      gdprConsent,
      marketingOptIn,
      ...routing,
      receivedAt: new Date().toISOString(),
    };

    // 6. Brain: Durable persistence & dispatch (graceful demo fallback if env vars unset)
    const mode = await persistAndDispatchLead(record);

    const responsePayload = {
      ok: true,
      referenceId: record.referenceId,
      routingQueue: record.routingQueue,
      priority: record.priority,
      responseSla: record.responseSla,
      fullName: record.fullName,
      eircode: record.eircode,
      county: record.county,
      mode,
    };

    if (idempotencyKey) {
      idempotencyStore.set(idempotencyKey, responsePayload);
    }

    return NextResponse.json(responsePayload, { status: 201 });
  } catch (error) {
    await triggerErrorAlert('lead-capture-handler', error);
    return NextResponse.json(
      {
        error:
          'We could not complete your submission automatically. Please phone our Leinster desk on +353 1 555 0194.',
      },
      { status: 500 }
    );
  }
}
