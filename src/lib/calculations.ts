import type { AppSettings, ExpenseEntry, FixedExpense, WeekSummary } from '@/types'
import {
  getWeekStart,
  getWeekEnd,
  getWeeksInRange,
  isInDateRange,
  resolveVersionedAmount,
  parseISO,
  startOfMonth,
  isBefore,
} from '@/lib/dateUtils'

const AVG_WEEKS_PER_MONTH = 4.33

export function getEffectiveSalary(settings: AppSettings, date: Date): number {
  return resolveVersionedAmount(settings.salaryVersions, date)
}

export function getEffectiveSavings(settings: AppSettings, date: Date): number {
  return resolveVersionedAmount(settings.savingsGoalVersions, date)
}

export function getEffectiveFixedTotal(fixedExpenses: FixedExpense[], date: Date): number {
  return fixedExpenses.reduce((sum, fe) => {
    const amount = resolveVersionedAmount(fe.versions, date)
    return sum + amount
  }, 0)
}

export function computeWeeklyBudget(
  settings: AppSettings,
  fixedExpenses: FixedExpense[],
  referenceDate: Date,
): number {
  const monthRef = startOfMonth(referenceDate)
  const salary = getEffectiveSalary(settings, monthRef)
  const savings = getEffectiveSavings(settings, monthRef)
  const fixed = getEffectiveFixedTotal(fixedExpenses, monthRef)
  const spendable = salary - savings - fixed
  return Math.max(0, spendable / AVG_WEEKS_PER_MONTH)
}

export function getEntriesInRange(entries: ExpenseEntry[], from: Date, to: Date): ExpenseEntry[] {
  return entries.filter((e) => isInDateRange(e.date, from, to))
}

export function sumEntries(entries: ExpenseEntry[]): number {
  return entries.reduce((s, e) => s + e.amount, 0)
}

export function computeWeekSummaries(
  entries: ExpenseEntry[],
  fixedExpenses: FixedExpense[],
  settings: AppSettings,
  today: Date = new Date(),
): WeekSummary[] {
  if (entries.length === 0 && settings.salaryVersions.length === 0) return []

  // Find the earliest relevant date (first entry or first salary version)
  const firstEntryDate =
    entries.length > 0
      ? entries.reduce((earliest, e) =>
          e.date < earliest.date ? e : earliest,
        ).date
      : null

  const firstSalaryDate =
    settings.salaryVersions.length > 0 ? settings.salaryVersions[0].effectiveFrom : null

  const earliestStr = [firstEntryDate, firstSalaryDate]
    .filter(Boolean)
    .sort()[0]

  if (!earliestStr) return []

  const earliest = parseISO(earliestStr)
  const fromWeek = getWeekStart(isBefore(earliest, today) ? earliest : today)
  const toWeek = getWeekStart(today)

  const weekStarts = getWeeksInRange(fromWeek, toWeek)

  const summaries: WeekSummary[] = []
  let carryOver = 0

  for (const weekStart of weekStarts) {
    const weekEnd = getWeekEnd(weekStart)
    const weeklyBudget = computeWeeklyBudget(settings, fixedExpenses, weekStart)
    const adjustedBudget = Math.max(0, weeklyBudget - carryOver)
    const weekEntries = getEntriesInRange(entries, weekStart, weekEnd)
    const spent = sumEntries(weekEntries)
    const remaining = adjustedBudget - spent
    const isOverBudget = remaining < 0

    summaries.push({
      weekStart,
      weekEnd,
      weeklyBudget,
      carryOver,
      adjustedBudget,
      spent,
      remaining,
      isOverBudget,
    })

    // Carry-over: only the deficit of this week (not cumulative)
    carryOver = isOverBudget ? Math.abs(remaining) : 0
  }

  return summaries
}

export function getCurrentWeekSummary(
  entries: ExpenseEntry[],
  fixedExpenses: FixedExpense[],
  settings: AppSettings,
): WeekSummary | null {
  const summaries = computeWeekSummaries(entries, fixedExpenses, settings)
  if (summaries.length === 0) return null
  return summaries[summaries.length - 1]
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatEuroShort(amount: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export { AVG_WEEKS_PER_MONTH }
