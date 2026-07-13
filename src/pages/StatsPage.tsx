import { useState } from 'react'
import { ChevronLeft, ChevronRight, TrendingDown, Wallet, PiggyBank, Home, PieChart, BarChart3, CalendarRange } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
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
      <h1 className="animate-fade-slide-up text-2xl font-bold bg-gradient-to-r from-[#f1f5f9] to-[#c4b5fd] bg-clip-text text-transparent">
        Statistieken
      </h1>

      <div className="animate-fade-slide-up flex items-center justify-between" style={{ '--stagger': 1 } as React.CSSProperties}>
        <button onClick={prevMonth} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e293b] text-[#94a3b8] transition-transform active:scale-90 active:opacity-70">
          <ChevronLeft size={20} />
        </button>
        <span className="font-semibold text-[#f1f5f9] capitalize">
          {formatMonthLabel(monthDate)}
        </span>
        <button
          onClick={nextMonth}
          disabled={isCurrentMonth}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e293b] text-[#94a3b8] transition-transform disabled:opacity-30 active:scale-90 active:opacity-70"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div key={monthDate.toISOString()} className="grid grid-cols-2 gap-3">
        <StatCard icon={TrendingDown} color="#f43f5e" label="Uitgegeven" value={formatEuroShort(summary.totalSpent)} stagger={1} />
        <StatCard icon={Wallet} color="#6366f1" label="Budget" value={formatEuroShort(summary.spendable)} stagger={2} />
        <StatCard icon={PiggyBank} color="#22c55e" label="Gespaard" value={formatEuro(summary.savings)} stagger={3} />
        <StatCard icon={Home} color="#f59e0b" label="Vaste lasten" value={formatEuroShort(summary.fixedTotal)} stagger={4} />
      </div>

      <Card className="animate-fade-slide-up" style={{ '--stagger': 5 } as React.CSSProperties}>
        <div className="mb-3 flex items-center gap-2">
          <BarChart3 size={16} className="text-[#6366f1]" />
          <h2 className="text-sm font-semibold text-[#94a3b8]">Weekoverzicht</h2>
        </div>
        <WeeklyBarChart monthDate={monthDate} />
      </Card>

      <Card className="animate-fade-slide-up" style={{ '--stagger': 6 } as React.CSSProperties}>
        <div className="mb-3 flex items-center gap-2">
          <PieChart size={16} className="text-[#a855f7]" />
          <h2 className="text-sm font-semibold text-[#94a3b8]">Per categorie</h2>
        </div>
        <CategoryPieChart monthDate={monthDate} />
      </Card>

      <Card className="animate-fade-slide-up" style={{ '--stagger': 7 } as React.CSSProperties}>
        <div className="mb-3 flex items-center gap-2">
          <CalendarRange size={16} className="text-[#f59e0b]" />
          <h2 className="text-sm font-semibold text-[#94a3b8]">Afgelopen 6 maanden</h2>
        </div>
        <MonthHistoryChart />
      </Card>
    </div>
  )
}
