import { useMemo } from 'react'
import { useBudgetStore } from '@/store'
import type { ExpenseCategory } from '@/types'
import { isInMonth } from '@/lib/dateUtils'
import { sumEntries, getEffectiveSalary, getEffectiveSavings, getEffectiveFixedTotal } from '@/lib/calculations'
import { startOfMonth } from '@/lib/dateUtils'

export function useMonthSummary(monthDate: Date) {
  const entries = useBudgetStore((s) => s.entries)
  const fixedExpenses = useBudgetStore((s) => s.fixedExpenses)
  const settings = useBudgetStore((s) => s.settings)

  return useMemo(() => {
    const monthEntries = entries.filter((e) => isInMonth(e.date, monthDate))
    const totalSpent = sumEntries(monthEntries)

    const ref = startOfMonth(monthDate)
    const salary = getEffectiveSalary(settings, ref)
    const savings = getEffectiveSavings(settings, ref)
    const fixedTotal = getEffectiveFixedTotal(fixedExpenses, ref)
    const spendable = Math.max(0, salary - savings - fixedTotal)

    const byCategory = monthEntries.reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + e.amount
      return acc
    }, {})

    return {
      totalSpent,
      spendable,
      salary,
      savings,
      fixedTotal,
      byCategory: byCategory as Partial<Record<ExpenseCategory, number>>,
      entries: monthEntries,
    }
  }, [entries, fixedExpenses, settings, monthDate])
}
