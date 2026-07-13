import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { WeeklyBarChart } from '@/components/stats/WeeklyBarChart'
import { CategoryPieChart } from '@/components/stats/CategoryPieChart'
import { MonthHistoryChart } from '@/components/stats/MonthHistoryChart'
import { useMonthSummary } from '@/hooks/useMonthSummary'
import { formatEuro, formatEuroShort } from '@/lib/calculations'
import { formatMonthLabel } from '@/lib/dateUtils'
import { subMonths, addMonths, startOfMonth } from 'date-fns'

export function StatsPage() {
  const [monthDate, setMonthDate] = useState(startOfMonth(new Date()))
  const summary = useMonthSummary(monthDate)

  function prevMonth() {
    setMonthDate((d) => startOfMonth(subMonths(d, 1)))
  }

  function nextMonth() {
    const next = startOfMonth(addMonths(monthDate, 1))
    if (next <= startOfMonth(new Date())) {
      setMonthDate(next)
    }
  }

  const isCurrentMonth = monthDate.getTime() === startOfMonth(new Date()).getTime()

  return (
    <div className="px-4 pt-12 pb-4 flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-[#f1f5f9]">Statistieken</h1>

      <div className="flex items-center justify-between">
        <button onClick={prevMonth} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e293b] text-[#94a3b8] active:opacity-70">
          <ChevronLeft size={20} />
        </button>
        <span className="font-semibold text-[#f1f5f9] capitalize">
          {formatMonthLabel(monthDate)}
        </span>
        <button
          onClick={nextMonth}
          disabled={isCurrentMonth}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e293b] text-[#94a3b8] disabled:opacity-30 active:opacity-70"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-xs text-[#94a3b8]">Uitgegeven</p>
          <p className="mt-1 text-lg font-bold text-[#f1f5f9]">{formatEuroShort(summary.totalSpent)}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#94a3b8]">Budget</p>
          <p className="mt-1 text-lg font-bold text-[#6366f1]">{formatEuroShort(summary.spendable)}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#94a3b8]">Gespaard</p>
          <p className="mt-1 text-lg font-bold text-[#22c55e]">{formatEuro(summary.savings)}</p>
        </Card>
        <Card>
          <p className="text-xs text-[#94a3b8]">Vaste lasten</p>
          <p className="mt-1 text-lg font-bold text-[#f1f5f9]">{formatEuroShort(summary.fixedTotal)}</p>
        </Card>
      </div>

      <Card>
        <h2 className="mb-3 text-sm font-semibold text-[#94a3b8]">Weekoverzicht</h2>
        <WeeklyBarChart monthDate={monthDate} />
      </Card>

      <Card>
        <h2 className="mb-3 text-sm font-semibold text-[#94a3b8]">Per categorie</h2>
        <CategoryPieChart monthDate={monthDate} />
      </Card>

      <Card>
        <h2 className="mb-3 text-sm font-semibold text-[#94a3b8]">Afgelopen 6 maanden</h2>
        <MonthHistoryChart />
      </Card>
    </div>
  )
}
