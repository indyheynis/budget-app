import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useBudgetStore } from '@/store'
import { ExpenseList } from '@/components/expenses/ExpenseList'
import { AddExpenseModal } from '@/components/expenses/AddExpenseModal'
import type { ExpenseEntry } from '@/types'
import { isInMonth, isInWeek, getWeekStart } from '@/lib/dateUtils'
import { formatEuroShort } from '@/lib/calculations'

type Filter = 'week' | 'month' | 'all'

export function ExpensesPage() {
  const entries = useBudgetStore((s) => s.entries)
  const openAddExpense = useBudgetStore((s) => s.openAddExpense)
  const [filter, setFilter] = useState<Filter>('week')

  const today = new Date()

  function filterEntries(entries: ExpenseEntry[]): ExpenseEntry[] {
    if (filter === 'week') return entries.filter((e) => isInWeek(e.date, getWeekStart(today)))
    if (filter === 'month') return entries.filter((e) => isInMonth(e.date, today))
    return entries
  }

  const filtered = filterEntries(entries)
  const total = filtered.reduce((s, e) => s + e.amount, 0)

  const FILTERS: { value: Filter; label: string }[] = [
    { value: 'week', label: 'Deze week' },
    { value: 'month', label: 'Deze maand' },
    { value: 'all', label: 'Alles' },
  ]

  return (
    <div className="px-4 pt-12 pb-4 flex flex-col gap-4">
      <div className="animate-fade-slide-up flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#f1f5f9]">Uitgaves</h1>
          {filtered.length > 0 && (
            <p className="text-sm text-[#f43f5e]">{formatEuroShort(total)} totaal</p>
          )}
        </div>
        <button
          onClick={openAddExpense}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#fb7185] to-[#f43f5e] transition-transform active:scale-90"
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      <div className="animate-fade-slide-up flex gap-2" style={{ '--stagger': 1 } as React.CSSProperties}>
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
              filter === value
                ? 'scale-105 bg-[#f43f5e] text-white shadow-md shadow-[#f43f5e]/30'
                : 'bg-[#1e293b] text-[#94a3b8] active:scale-95'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ExpenseList key={filter} entries={filtered} />
      <AddExpenseModal />
    </div>
  )
}
