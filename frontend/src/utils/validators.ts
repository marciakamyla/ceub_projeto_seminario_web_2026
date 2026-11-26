import { User } from '../types/user';

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  // Aceita formatos brasileiros comuns: (XX) 9XXXX-XXXX ou (XX) XXXX-XXXX ou 10-11 dígitos numéricos
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length >= 10 && cleanPhone.length <= 11;
}

export function formatPhone(value: string): string {
  const clean = value.replace(/\D/g, '').slice(0, 11);
  if (clean.length === 0) return '';
  if (clean.length <= 2) return `(${clean}`;
  if (clean.length <= 6) return `(${clean.slice(0, 2)}) ${clean.slice(2)}`;
  if (clean.length <= 10) {
    return `(${clean.slice(0, 2)}) ${clean.slice(2, 6)}-${clean.slice(6)}`;
  }
  return `(${clean.slice(0, 2)}) ${clean.slice(2, 7)}-${clean.slice(7, 11)}`;
}

export function isDuplicateEmail(
  email: string,
  users: User[],
  currentUserId?: string
): boolean {
  const normalized = email.trim().toLowerCase();
  return users.some(
    (user) => user.email.toLowerCase() === normalized && user.id !== currentUserId
  );
}
