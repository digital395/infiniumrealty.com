export const PHONE_RE = /^[6-9]\d{9}$/;
export const NAME_RE = /^[A-Za-z][A-Za-z ]{1,}$/;

/** Accepts 9876543210, +91 98765 43210, 919876543210, 09876543210 */
export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}
