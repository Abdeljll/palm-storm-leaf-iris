import type { Lang } from "@/lib/content";

export type Ticket = {
  id: string;
  service: string;
  topic: string;
  when: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created: string;
};

const KEY = "adev-tickets";

export function makeTicketId() {
  const n = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0");
  return `ADEV-${n}`;
}

export function loadTickets(): Ticket[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTicket).slice(0, 8);
  } catch {
    return [];
  }
}

export function saveTicket(ticket: Ticket) {
  const next = [ticket, ...loadTickets().filter((item) => item.id !== ticket.id)].slice(0, 8);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function removeTicket(id: string) {
  const next = loadTickets().filter((item) => item.id !== id);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function formatCad(amount: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function isTicket(value: unknown): value is Ticket {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return typeof row.id === "string" && typeof row.message === "string";
}
