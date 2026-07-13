import { useBudgetStore } from '@/store'
import { Badge } from '@/components/ui/Badge'
import { formatEuro } from '@/lib/calculations'
import { formatDisplayDate } from '@/lib/dateUtils'

export function RecentExpenses() {
  const entries = useBudgetStore((s) => s.entries)
  const openEditExpense = useBudgetStore((s) => s.openEditExpense)

  const recent = [...entries]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 5)

  if (recent.length === 0) return null

  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">
        Recent
      </h2>
      <div className="rounded-2xl bg-[#1e293b] divide-y divide-[#334155]/50 overflow-hidden">
        {recent.map((e) => (
          <button
            key={e.id}
            onClick={() => openEditExpense(e.id)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left active:bg-[#334155]"
          >
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-[#f1f5f9]">
                {e.description || '—'}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-[#475569]">{formatDisplayDate(e.date)}</span>
                <Badge category={e.category} />
              </div>
            </div>
            <span className="shrink-0 text-sm font-semibold text-[#f1f5f9]">
              {formatEuro(e.amount)}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
