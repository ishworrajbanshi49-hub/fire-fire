import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

export async function isOAuthProviderEnabled(
  provider: 'google' | 'facebook'
): Promise<boolean> {
  if (!supabaseUrl || !supabaseKey) return false;
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: supabaseKey }
    });
    if (!res.ok) return false;
    const data = (await res.json()) as {
      external?: Record<string, boolean>;
    };
    return Boolean(data.external?.[provider]);
  } catch {
    return false;
  }
}

export function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export function isMissingTableError(err: unknown): boolean {
  const e = err as { code?: string; message?: string } | null;
  const code = e?.code || '';
  const msg = (e?.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('does not exist') ||
    msg.includes('could not find the table')
  );
}

export function getSupabaseErrorMessage(err: unknown): string {
  const e = err as { code?: string; message?: string; status?: number } | null;
  const msg = e?.message || '';
  const lower = msg.toLowerCase();

  if (isMissingTableError(err)) {
    return 'Supabase tables अझै बनेका छैनन्। कृपया Owner Panel भित्रको SQL Setup स्क्रिप्ट Supabase SQL Editor मा Run गर्नुहोस्।';
  }
  if (lower.includes('invalid login credentials')) {
    return 'Email ID वा Password मिलेन!';
  }
  if (lower.includes('email not confirmed')) {
    return 'कृपया पहिले आफ्नो Email Inbox मा आएको Verification Link क्लिक गरी Confirm गर्नुहोस्।';
  }
  if (lower.includes('user already registered')) {
    return 'यो Email ID बाट पहिले नै अकाउन्ट बनिसकेको छ। कृपया Login गर्नुहोस्।';
  }
  if (lower.includes('password should be at least')) {
    return 'Password कम्तिमा ६ अक्षरको हुनुपर्छ।';
  }
  if (lower.includes('provider is not enabled') || lower.includes('unsupported provider')) {
    return 'Supabase Dashboard -> Authentication -> Providers मा यो लगइन विकल्प Enable गरिएको छैन।';
  }
  if (lower.includes('row-level security')) {
    return 'Permission Denied: कृपया प्रमाणित (Verified) अकाउन्ट वा Owner Gmail बाट प्रयास गर्नुहोस्।';
  }
  return msg || 'केही समस्या आयो, कृपया पुनः प्रयास गर्नुहोस्।';
}
