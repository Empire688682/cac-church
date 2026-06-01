import { format, formatDistanceToNow, parseISO, isToday, isYesterday } from "date-fns";

export function formatDate(iso: string, fmt = "d MMM yyyy"): string {
  return format(parseISO(iso), fmt);
}

export function formatDateTime(iso: string): string {
  return format(parseISO(iso), "d MMM yyyy, h:mm a");
}

export function formatRelative(iso: string): string {
  const date = parseISO(iso);
  if (isToday(date)) return `Today, ${format(date, "h:mm a")}`;
  if (isYesterday(date)) return `Yesterday, ${format(date, "h:mm a")}`;
  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatTime(iso: string): string {
  return format(parseISO(iso), "h:mm a");
}

export function formatMonthYear(iso: string): string {
  return format(parseISO(iso), "MMMM yyyy");
}

export function getShortMonth(iso: string): string {
  return format(parseISO(iso), "MMM");
}

export function daysUntil(iso: string): number {
  const now  = new Date();
  const date = parseISO(iso);
  return Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function currentYear(): number {
  return new Date().getFullYear();
}

export function currentMonthName(): string {
  return format(new Date(), "MMMM");
}
