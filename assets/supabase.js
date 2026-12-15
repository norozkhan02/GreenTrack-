import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.0/+esm';

const SUPABASE_URL = 'https://ygjpekrajmwfhgkrbwif.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_hJK-05tqUsX5Jp-mxz5Naw_fCDkNV-j';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export function showMessage(element, message, type = 'info') {
  if (!element) return;
  element.textContent = message;
  element.dataset.type = type;
  element.hidden = false;
}
export function clearMessage(element) {
  if (element) { element.hidden = true; element.textContent = ''; }
}
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
export function formatTime(value) {
  return value ? new Date(value).toLocaleString() : 'No recent update';
}
