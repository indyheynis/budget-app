import {
  startOfWeek,
  endOfWeek,
  addWeeks,
  format,
  parseISO,
  isWithinInterval,
  startOfMonth,
  endOfMonth,
  subMonths,
  isBefore,
  isAfter,
} from 'date-fns'
import { nl } from 'date-fns/locale'

export function getWeekStart(date: Date): Date {
  return startOfWeek(date, { weekStartsOn: 1 })
}

export function getWeekEnd(date: Date): Date {
  return endOfWeek(date, { weekStartsOn: 1 })
}

export function getWeeksInRange(from: Date, to: Date): Date[] {
  const weeks: Date[] = []
  let current = getWeekStart(from)
  while (!isAfter(current, to)) {
    weeks.push(current)
    current = addWeeks(current, 1)
  }
  return weeks
}

export function isInWeek(dateStr: string, weekStart: Date): boolean {
  const date = parseISO(dateStr)
  return isWithinInterval(date, {
    start: weekStart,
    end: getWeekEnd(weekStart),
  })
}

export function isInMonth(dateStr: string, monthDate: Date): boolean {
  const date = parseISO(dateStr)
  return isWithinInterval(date, {
    start: startOfMonth(monthDate),
    end: endOfMonth(monthDate),
  })
}

export function isInDateRange(dateStr: string, from: Date, to: Date): boolean {
  const date = parseISO(dateStr)
  return isWithinInterval(date, { start: from, end: to })
}

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function formatDisplayDate(dateStr: string): string {
  return format(parseISO(dateStr), 'EEE d MMM', { locale: nl })
}

export function formatWeekLabel(weekStart: Date): string {
  return format(weekStart, 'd MMM', { locale: nl })
}

export function formatMonthLabel(date: Date): string {
  return format(date, 'MMMM yyyy', { locale: nl })
}

export function getMonthsBack(n: number): Date[] {
  const months: Date[] = []
  for (let i = n - 1; i >= 0; i--) {
    months.push(subMonths(startOfMonth(new Date()), i))
  }
  return months
}

export function resolveVersionedAmount(
  versions: Array<{ effectiveFrom: string; amount: number }>,
  date: Date,
): number {
  const sorted = [...versions].sort((a, b) =>
    a.effectiveFrom.localeCompare(b.effectiveFrom),
  )
  let resolved = 0
  for (const v of sorted) {
    if (!isAfter(parseISO(v.effectiveFrom), date)) {
      resolved = v.amount
    }
  }
  return resolved
}

/** Returns the version that applies on `date` (the latest whose effectiveFrom <= date), or null. */
export function resolveVersion<T extends { effectiveFrom: string }>(
  versions: T[],
  date: Date,
): T | null {
  const sorted = [...versions].sort((a, b) =>
    a.effectiveFrom.localeCompare(b.effectiveFrom),
  )
  let resolved: T | null = null
  for (const v of sorted) {
    if (!isAfter(parseISO(v.effectiveFrom), date)) {
      resolved = v
    }
  }
  return resolved
}

/** Current month as an `<input type="month">` value, e.g. "2026-07". */
export function currentMonthStr(): string {
  return format(new Date(), 'yyyy-MM')
}

/** Convert a month string "2026-07" to a first-of-month effectiveFrom "2026-07-01". */
export function monthToEffectiveFrom(month: string): string {
  return `${month}-01`
}

/** Extract the month portion "2026-07" from an effectiveFrom "2026-07-01". */
export function effectiveFromToMonth(effectiveFrom: string): string {
  return effectiveFrom.slice(0, 7)
}

/** Human month label, e.g. "juli 2026". */
export function formatMonthStr(month: string): string {
  const label = format(parseISO(`${month}-01`), 'LLLL yyyy', { locale: nl })
  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function firstDayOfCurrentMonth(): string {
  return format(startOfMonth(new Date()), 'yyyy-MM-dd')
}

export function firstDayOfNextMonth(): string {
  const next = new Date()
  next.setMonth(next.getMonth() + 1, 1)
  return format(next, 'yyyy-MM-dd')
}

export { parseISO, startOfMonth, endOfMonth, subMonths, isBefore, isAfter, format }
