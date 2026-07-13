import { useMemo } from 'react'
import { useBudgetStore } from '@/store'
import { computeWeekSummaries, getCurrentWeekSummary } from '@/lib/calculations'

export function useWeeklyBudget() {
  const entries = useBudgetStore((s) => s.entries)
  const fixedExpenses = useBudgetStore((s) => s.fixedExpenses)
  const settings = useBudgetStore((s) => s.settings)

  const summaries = useMemo(
    () => computeWeekSummaries(entries, fixedExpenses, settings),
    [entries, fixedExpenses, settings],
  )

  const current = useMemo(
    () => getCurrentWeekSummary(entries, fixedExpenses, settings),
    [entries, fixedExpenses, settings],
  )

  const isSetup = settings.salaryVersions.length > 0

  return { summaries, current, isSetup }
}
