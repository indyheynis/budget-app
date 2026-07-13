import { useNavigate } from 'react-router-dom'
import { Settings } from 'lucide-react'
import { useWeeklyBudget } from '@/hooks/useWeeklyBudget'
import { WeekBudgetCard } from '@/components/dashboard/WeekBudgetCard'
import { DeficitBanner } from '@/components/dashboard/DeficitBanner'
import { RecentExpenses } from '@/components/dashboard/RecentExpenses'
import { QuickAddFab } from '@/components/dashboard/QuickAddFab'
import { AddExpenseModal } from '@/components/expenses/AddExpenseModal'
import { formatEuro } from '@/lib/calculations'
import { useBudgetStore } from '@/store'
import { resolveVersionedAmount } from '@/lib/dateUtils'

export function DashboardPage() {
  const { current, isSetup } = useWeeklyBudget()
  const navigate = useNavigate()
  const settings = useBudgetStore((s) => s.settings)
  const fixedExpenses = useBudgetStore((s) => s.fixedExpenses)

  const salary = resolveVersionedAmount(settings.salaryVersions, new Date())
  const savings = resolveVersionedAmount(settings.savingsGoalVersions, new Date())
  const fixedTotal = fixedExpenses.reduce(
    (s, fe) => s + resolveVersionedAmount(fe.versions, new Date()),
    0,
  )

  if (!isSetup) {
    return (
      <div className="flex flex-col items-center justify-center min-h-dvh px-6 text-center gap-4">
        <div className="text-5xl">💰</div>
        <h1 className="text-2xl font-bold text-[#f1f5f9]">Welkom bij Budget</h1>
        <p className="text-[#94a3b8]">Stel eerst je salaris in om te beginnen.</p>
        <button
          onClick={() => navigate('/settings')}
          className="mt-2 rounded-xl bg-[#6366f1] px-6 py-3 font-semibold text-white active:opacity-80"
        >
          Naar instellingen
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 pt-12 pb-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#f1f5f9]">Budget</h1>
        <button onClick={() => navigate('/settings')} className="text-[#475569]">
          <Settings size={22} />
        </button>
      </div>

      {current && (
        <>
          {current.carryOver > 0 && <DeficitBanner carryOver={current.carryOver} />}
          <WeekBudgetCard summary={current} />
        </>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#1e293b] p-4">
          <p className="text-xs text-[#94a3b8]">Salaris</p>
          <p className="mt-1 font-semibold text-[#f1f5f9]">{formatEuro(salary)}</p>
        </div>
        <div className="rounded-2xl bg-[#1e293b] p-4">
          <p className="text-xs text-[#94a3b8]">Spaardoel</p>
          <p className="mt-1 font-semibold text-[#22c55e]">{formatEuro(savings)}</p>
        </div>
        <div className="rounded-2xl bg-[#1e293b] p-4">
          <p className="text-xs text-[#94a3b8]">Vaste lasten</p>
          <p className="mt-1 font-semibold text-[#f1f5f9]">{formatEuro(fixedTotal)}</p>
        </div>
        <div className="rounded-2xl bg-[#1e293b] p-4">
          <p className="text-xs text-[#94a3b8]">Vrij te besteden</p>
          <p className="mt-1 font-semibold text-[#6366f1]">
            {formatEuro(Math.max(0, salary - savings - fixedTotal))}
          </p>
        </div>
      </div>

      <RecentExpenses />

      <QuickAddFab />
      <AddExpenseModal />
    </div>
  )
}
