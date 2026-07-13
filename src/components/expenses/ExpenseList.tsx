import { useBudgetStore } from '@/store'
import { ExpenseItem } from './ExpenseItem'
import { EmptyState } from '@/components/ui/EmptyState'
import { Receipt } from 'lucide-react'
import type { ExpenseEntry } from '@/types'
import { formatDisplayDate } from '@/lib/dateUtils'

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

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(grouped).map(([date, dayEntries]) => (
        <div key={date} className="rounded-2xl bg-[#1e293b] overflow-hidden">
          <div className="px-4 py-2 border-b border-[#334155]">
            <span className="text-sm font-medium text-[#94a3b8]">
              {formatDisplayDate(date)}
            </span>
          </div>
          <div className="px-4 divide-y divide-[#334155]/50">
            {dayEntries.map((e) => (
              <ExpenseItem
                key={e.id}
                entry={e}
                onEdit={openEditExpense}
                onDelete={removeEntry}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
