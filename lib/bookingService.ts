import crypto from 'node:crypto';
import net from 'node:net';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const ALLOWED_CONSULTATION_TYPES = new Set([
  'General Cardiology Consultation',
  'Follow-up Consultation',
  'Preventive Heart Check-up',
]);

const ALLOWED_VISIT_TYPES = new Set(['First Visit', 'Follow-up']);

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateEntry>();

export function checkRateLimit(ip: string, limit = 25, windowMs = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);
  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) {
    return false;
  }
  existing.count += 1;
  return true;
}

export function getSupabaseConfig(): { url: string; key: string } | null {
  const rawUrl = process.env.SUPABASE_URL?.trim() || '';
  const projectId =
    process.env.SUPABASE_PROJECT_ID?.trim() ||
    process.env.SUPABASE_PROJECT_REF?.trim() ||
    '';

  let resolvedUrl = '';
  if (rawUrl) {
    resolvedUrl = /^[a-z0-9-]+$/i.test(rawUrl) ? `https://${rawUrl}.supabase.co` : rawUrl;
  } else if (projectId && /^[a-z0-9-]+$/i.test(projectId)) {
    resolvedUrl = `https://${projectId}.supabase.co`;
  }

  const apiKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_API_KEY?.trim() ||
    process.env.SUPABASE_KEY?.trim() ||
    '';

  if (!resolvedUrl || !apiKey) {
    return null;
  }

  try {
    const parsed = new URL(resolvedUrl);
    if (parsed.protocol !== 'https:') {
      return null;
    }
  } catch {
    return null;
  }

  return { url: resolvedUrl, key: apiKey };
}

let cachedSupabaseClient: SupabaseClient | null = null;
let cachedSupabaseFingerprint = '';

function getSupabaseClient(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    return null;
  }
  const fingerprint = `${cfg.url}|${cfg.key.slice(0, 16)}`;
  if (!cachedSupabaseClient || cachedSupabaseFingerprint !== fingerprint) {
    cachedSupabaseClient = createClient(cfg.url, cfg.key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    cachedSupabaseFingerprint = fingerprint;
  }
  return cachedSupabaseClient;
}

function normalizeIndianPhone(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.replace(/[\s\-().]/g, '');
  let digits = cleaned;
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

function isValidEmail(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

function isFutureOrTodayDate(dateStr: unknown): boolean {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return false;
  }
  const now = new Date();
  const istNow = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const istTodayStr = istNow.toISOString().slice(0, 10);
  return dateStr >= istTodayStr;
}

function generateReference(prefix: string): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
    now.getUTCDate()
  ).padStart(2, '0')}`;
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  const ipType = net.isIP(lower);
  if (ipType === 4) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
  }
  if (ipType === 6) {
    if (lower === '::1' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
      return true;
    }
  }
  return false;
}

async function forwardToConfiguredWebhook(payload: Record<string, unknown>): Promise<boolean> {
  const rawWebhookUrl = process.env.CLINIC_BOOKING_WEBHOOK_URL?.trim();
  if (!rawWebhookUrl) {
    return false;
  }
  let parsed: URL;
  try {
    parsed = new URL(rawWebhookUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' || isPrivateOrLoopbackHost(parsed.hostname)) {
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export interface ServiceResult {
  status: number;
  body: Record<string, unknown>;
}

export function getHealthPayload(): Record<string, unknown> {
  const supabaseConfigured = Boolean(getSupabaseConfig());
  const hasWebhook = Boolean(process.env.CLINIC_BOOKING_WEBHOOK_URL?.trim());
  return {
    status: 'ok',
    bookingIntegration: supabaseConfigured
      ? 'supabase'
      : hasWebhook
        ? 'webhook_configured'
        : 'demo_intake',
  };
}

export async function processAppointmentSubmission(
  rawBody: unknown,
  clientIp: string
): Promise<ServiceResult> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        error:
          'Too many appointment requests submitted from this connection. Please wait a few minutes or call the clinic directly.',
      },
    };
  }

  const body = (rawBody ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Please enter the patient’s full name (2–100 characters).';
  }

  const normalizedPhone = normalizeIndianPhone(body.phone);
  if (!normalizedPhone) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (email.length > 0 && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  const ageNum = Number(body.age);
  if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    errors.age = 'Please enter a valid age between 1 and 120 years.';
  }

  const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
  if (!isFutureOrTodayDate(preferredDate)) {
    errors.preferredDate = 'Please select today or a future appointment date.';
  }

  const preferredTimeSlot =
    typeof body.preferredTimeSlot === 'string' ? body.preferredTimeSlot.trim() : '';
  if (preferredTimeSlot.length < 3 || preferredTimeSlot.length > 60) {
    errors.preferredTimeSlot = 'Please select a preferred time slot.';
  }

  const consultationType =
    typeof body.consultationType === 'string' ? body.consultationType.trim() : '';
  if (!ALLOWED_CONSULTATION_TYPES.has(consultationType)) {
    errors.consultationType = 'Please select a valid consultation type.';
  }

  const visitType = typeof body.visitType === 'string' ? body.visitType.trim() : '';
  if (!ALLOWED_VISIT_TYPES.has(visitType)) {
    errors.visitType = 'Please indicate whether this is a First Visit or Follow-up.';
  }

  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  if (reason.length < 4 || reason.length > 600) {
    errors.reason = 'Please briefly describe the reason for your visit (4–600 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: 400,
      body: {
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: errors,
      },
    };
  }

  const referenceNumber = generateReference('CC');
  const submittedAt = new Date().toISOString();
  const supabase = getSupabaseClient();
  const webhookConfigured = Boolean(process.env.CLINIC_BOOKING_WEBHOOK_URL?.trim());

  let persistedInSupabase = false;
  if (supabase) {
    const { error: dbError } = await supabase.from('appointments').insert([
      {
        reference_number: referenceNumber,
        status: 'pending_confirmation',
        full_name: fullName,
        phone: normalizedPhone,
        email: email || null,
        age: ageNum,
        preferred_date: preferredDate,
        preferred_time_slot: preferredTimeSlot,
        consultation_type: consultationType,
        visit_type: visitType,
        reason,
        submitted_at: submittedAt,
      },
    ]);

    if (dbError) {
      console.error('Supabase appointment insert error:', dbError.code ?? 'unknown', dbError.message);
      return {
        status: 502,
        body: {
          error:
            'Unable to save your appointment request to the clinic database right now. Please try again or contact the clinic directly.',
        },
      };
    }
    persistedInSupabase = true;
  }

  let forwarded = false;
  if (webhookConfigured) {
    forwarded = await forwardToConfiguredWebhook({
      event: 'appointment_request',
      referenceNumber,
      submittedAt,
      fullName,
      phone: normalizedPhone,
      email: email || undefined,
      age: ageNum,
      preferredDate,
      preferredTimeSlot,
      consultationType,
      visitType,
      reason,
    });
  }

  const isDemoMode = !persistedInSupabase && !forwarded;

  return {
    status: 201,
    body: {
      referenceNumber,
      status: 'pending_confirmation',
      isDemoMode,
      storageProvider: persistedInSupabase ? 'supabase' : forwarded ? 'webhook' : 'demo_intake',
      submittedAt,
      summary: {
        fullName,
        phone: normalizedPhone,
        preferredDate,
        preferredTimeSlot,
        consultationType,
        visitType,
      },
      message: persistedInSupabase
        ? 'Your appointment request has been securely saved. Slots are not confirmed until the clinic team verifies availability and contacts you.'
        : 'Your appointment request has been recorded. Slots are not confirmed until the clinic team verifies availability and contacts you.',
    },
  };
}

export async function processContactSubmission(
  rawBody: unknown,
  clientIp: string
): Promise<ServiceResult> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        error:
          'Too many enquiries submitted. Please try again in a few minutes or call the clinic directly.',
      },
    };
  }

  const body = (rawBody ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Please enter your name (2–100 characters).';
  }

  const normalizedPhone = normalizeIndianPhone(body.phone);
  if (!normalizedPhone) {
    errors.phone = 'Please enter a valid 10-digit Indian phone number.';
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (email.length > 0 && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (message.length < 6 || message.length > 1000) {
    errors.message = 'Please enter your enquiry message (6–1000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: 400,
      body: {
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: errors,
      },
    };
  }

  const referenceNumber = generateReference('ENQ');
  const submittedAt = new Date().toISOString();
  const supabase = getSupabaseClient();
  const webhookConfigured = Boolean(process.env.CLINIC_BOOKING_WEBHOOK_URL?.trim());

  let persistedInSupabase = false;
  if (supabase) {
    const { error: dbError } = await supabase.from('contact_enquiries').insert([
      {
        reference_number: referenceNumber,
        status: 'received',
        full_name: fullName,
        phone: normalizedPhone,
        email: email || null,
        message,
        submitted_at: submittedAt,
      },
    ]);

    if (dbError) {
      console.error('Supabase contact insert error:', dbError.code ?? 'unknown', dbError.message);
      return {
        status: 502,
        body: {
          error:
            'Unable to save your enquiry to the clinic database right now. Please try again or call the clinic directly.',
        },
      };
    }
    persistedInSupabase = true;
  }

  let forwarded = false;
  if (webhookConfigured) {
    forwarded = await forwardToConfiguredWebhook({
      event: 'contact_enquiry',
      referenceNumber,
      submittedAt,
      fullName,
      phone: normalizedPhone,
      email: email || undefined,
      message,
    });
  }

  return {
    status: 201,
    body: {
      referenceNumber,
      status: 'received',
      isDemoMode: !persistedInSupabase && !forwarded,
      storageProvider: persistedInSupabase ? 'supabase' : forwarded ? 'webhook' : 'demo_intake',
      submittedAt,
      message: persistedInSupabase
        ? 'Your enquiry has been saved for our clinic coordinator. Please note this form is for non-urgent clinic enquiries only.'
        : 'Your enquiry has been submitted. Please note this form is for non-urgent clinic enquiries only.',
    },
  };
}
