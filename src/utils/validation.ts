export function isEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function normalizePhone(phone: string): string {
  // Оставляем только цифры, плюс вначале если был
  const raw = phone.trim();
  const plus = raw.startsWith("+");
  const digits = raw.replace(/\D/g, "");
  return (plus ? "+" : "") + digits;
}

export function isPhoneValid(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function required(value: unknown): boolean {
  return !(value === null || value === undefined || (typeof value === "string" && value.trim() === ""));
}