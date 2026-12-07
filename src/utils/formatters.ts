export function formatCurrencyINR(amount: number): string {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatNumberIN(num: number): string {
  if (num === undefined || num === null || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-IN').format(num);
}

/**
 * Formats YYYY-MM-DD or Date into Indian DD/MM/YYYY format (Asia/Kolkata).
 */
export function formatDate(dateInput: string | Date): string {
  if (!dateInput) return '-';
  try {
    const raw = typeof dateInput === 'string' ? dateInput.trim() : dateInput;
    if (typeof raw === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(raw)) {
      return raw;
    }
    const d = new Date(raw);
    if (isNaN(d.getTime())) return String(dateInput);
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    }).format(d);
  } catch {
    return String(dateInput);
  }
}

export function formatTimeIN(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  }).format(date);
}

export function formatDateTimeIN(date: Date = new Date()): string {
  return `${formatDate(date)} ${formatTimeIN(date)}`;
}

export function maskMobileNumber(mobile: string): string {
  if (!mobile) return 'Not Provided';
  if (mobile.includes('XXXX')) return mobile;
  const digits = mobile.replace(/\D/g, '');
  if (digits.length < 4) return mobile;
  const prefix = digits.slice(0, 2);
  const suffix = digits.slice(-2);
  return `+91 ${prefix}XXXXXX${suffix}`;
}

export function getInitials(fullName: string): string {
  if (!fullName) return 'GP';
  const cleaned = fullName
    .replace(/^(Shri|Smt\.|Dr\.|Er\.|Prof\.|Adv\.)\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
