import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();

const isPlaceholderUrl = !rawUrl || rawUrl.includes('your-project-ref');
const isPlaceholderKey = !rawKey || rawKey.includes('your-supabase-');

let supabaseClient = null;

/**
 * Checks whether valid Supabase credentials are provided via Vite env variables.
 */
export function isSupabaseConfigured() {
  if (isPlaceholderUrl || isPlaceholderKey) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Lazily creates and returns a singleton Supabase client for browser inserts.
 */
export function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  if (!supabaseClient) {
    supabaseClient = createClient(rawUrl, rawKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }
  return supabaseClient;
}

function cleanText(value, fallback = '') {
  const str = String(value ?? '').trim();
  return str || fallback;
}

/**
 * Maps an enquiry form payload into the `public.enquiries` table row
 * and inserts it via the Supabase free-plan REST API (anon INSERT + RLS).
 */
export async function submitEnquiryToSupabase(payload) {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      code: 'NOT_CONFIGURED',
      message: 'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
    };
  }

  const row = {
    ticket_id: cleanText(payload?.ticket, `VT-ENQ-${Math.floor(100000 + Math.random() * 900000)}`),
    full_name: cleanText(payload?.name),
    business_name: cleanText(payload?.business),
    email: cleanText(payload?.email),
    phone: cleanText(payload?.phone),
    city: cleanText(payload?.city, '-'),
    service_interested: cleanText(payload?.product),
    consultation_mode: cleanText(payload?.connect, 'Home page form'),
    timeline: cleanText(payload?.timeline, 'This Month (Within 30 Days)'),
    project_description: cleanText(payload?.requirements),
    source_page: payload?.source === 'enquiry-page' ? 'enquiry-page' : 'home',
    status: 'new',
  };

  try {
    // Do not chain .select() so anon users only need INSERT permission under RLS.
    const { error } = await client.from('enquiries').insert([row]);
    if (error) {
      return {
        ok: false,
        code: error.code || 'SUPABASE_ERROR',
        message: error.message || 'Failed to save enquiry in Supabase.',
      };
    }
    return { ok: true, ticketId: row.ticket_id };
  } catch (err) {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message: err?.message || 'Network error while contacting Supabase.',
    };
  }
}

/**
 * Registers the Supabase backend bridge on `window` for legacy form scripts.
 */
export function registerEnquiryBackend() {
  if (typeof window !== 'undefined') {
    window.VTEnquiryBackend = {
      isConfigured: isSupabaseConfigured,
      submit: submitEnquiryToSupabase,
    };
  }
}

registerEnquiryBackend();
