import { useMemo } from 'react'
import { useBudgetStore } from '@/store'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '@/types'
import {
  computeWeekSummaries,
  computeWeeklyBudget,
  sumEntries,
} from '@/lib/calculations'
import {
  getMonthsBack,
  isInMonth,
  startOfMonth,
  formatWeekLabel,
  formatMonthLabel,
} from '@/lib/dateUtils'

export function useWeeklyChartData(monthDate: Date) {
  const entries = useBudgetStore((s) => s.entries)
  const fixedExpenses = useBudgetStore((s) => s.fixedExpenses)
  const settings = useBudgetStore((s) => s.settings)

  return useMemo(() => {
    const summaries = computeWeekSummaries(entries, fixedExpenses, settings)
    const monthRef = startOfMonth(monthDate)
    const weeklyBudget = computeWeeklyBudget(settings, fixedExpenses, monthDate)

    const monthSummaries = summaries.filter(
      (s) =>
        isInMonth(s.weekStart.toISOString().slice(0, 10), monthDate) ||
        isInMonth(s.weekEnd.toISOString().slice(0, 10), monthDate),
    )

    return {
      data: monthSummaries.map((s) => ({
        week: formatWeekLabel(s.weekStart),
        uitgegeven: Number(s.spent.toFixed(2)),
        budget: Number(s.adjustedBudget.toFixed(2)),
      })),
      weeklyBudget: Number(weeklyBudget.toFixed(2)),
      monthRef,
    }
  }, [entries, fixedExpenses, settings, monthDate])
}

export function useCategoryChartData(monthDate: Date) {
  const entries = useBudgetStore((s) => s.entries)

  return useMemo(() => {
    const monthEntries = entries.filter((e) => isInMonth(e.date, monthDate))
    const byCategory: Record<string, number> = {}

    for (const e of monthEntries) {
      byCategory[e.category] = (byCategory[e.category] ?? 0) + e.amount
    }

    return Object.entries(byCategory)
      .map(([cat, value]) => ({
        name: CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS] ?? cat,
        value: Number(value.toFixed(2)),
        color: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] ?? '#94a3b8',
      }))
      .sort((a, b) => b.value - a.value)
  }, [entries, monthDate])
}

export function useMonthHistoryChartData() {
  const entries = useBudgetStore((s) => s.entries)
  const fixedExpenses = useBudgetStore((s) => s.fixedExpenses)
  const settings = useBudgetStore((s) => s.settings)

  return useMemo(() => {
    const months = getMonthsBack(6)

    return months.map((monthDate) => {
      const monthEntries = entries.filter((e) => isInMonth(e.date, monthDate))
      const spent = sumEntries(monthEntries)
      const budget = computeWeeklyBudget(settings, fixedExpenses, monthDate) * 4.33

      return {
        maand: formatMonthLabel(monthDate).slice(0, 3),
        uitgegeven: Number(spent.toFixed(2)),
        budget: Number(budget.toFixed(2)),
      }
    })
  }, [entries, fixedExpenses, settings])
}
