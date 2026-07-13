import { useBudgetStore } from '@/store'
import { ExpenseItem } from './ExpenseItem'
import { EmptyState } from '@/components/ui/EmptyState'
import { Receipt } from 'lucide-react'
import type { ExpenseEntry } from '@/types'
import { formatDisplayDate } from '@/lib/dateUtils'
import { formatEuro } from '@/lib/calculations'

interface ExpenseListProps {
  entries: ExpenseEntry[]
}

export function ExpenseList({ entries }: ExpenseListProps) {
  const openEditExpense = useBudgetStore((s) => s.openEditExpense)
  const removeEntry = useBudgetStore((s) => s.removeEntry)

  if (entries.length === 0) {
    return (
      <EmptyState
        icon={<Receipt size={48} />}
        title="Geen uitgaves"
        description="Voeg je eerste uitgave toe via de + knop"
      />
    )
  }

  // Group by date descending
  const grouped = entries
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .reduce<Record<string, ExpenseEntry[]>>((acc, e) => {
      acc[e.date] = acc[e.date] ? [...acc[e.date], e] : [e]
      return acc
    }, {})

  let rowIndex = 0

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(grouped).map(([date, dayEntries], groupIndex) => {
        const dayTotal = dayEntries.reduce((s, e) => s + e.amount, 0)
        return (
          <div
            key={date}
            className="animate-fade-slide-up overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl"
            style={{ '--stagger': groupIndex } as React.CSSProperties}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
              <span className="text-sm font-semibold text-[#cbd5e1]">
                {formatDisplayDate(date)}
              </span>
              <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-300 tabular-nums">
                {formatEuro(dayTotal)}
              </span>
            </div>
            <div className="px-4 divide-y divide-white/[0.06]">
              {dayEntries.map((e) => {
                const stagger = rowIndex
                rowIndex += 1
                return (
                  <ExpenseItem
                    key={e.id}
                    entry={e}
                    onEdit={openEditExpense}
                    onDelete={removeEntry}
                    stagger={Math.min(stagger, 8)}
                  />
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
