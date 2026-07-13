import { useNavigate } from 'react-router-dom'
import { Settings, Wallet, PiggyBank, Home as HomeIcon, Sparkles } from 'lucide-react'
import { useWeeklyBudget } from '@/hooks/useWeeklyBudget'
import { WeekBudgetCard } from '@/components/dashboard/WeekBudgetCard'
import { DeficitBanner } from '@/components/dashboard/DeficitBanner'
import { RecentExpenses } from '@/components/dashboard/RecentExpenses'
import { QuickAddFab } from '@/components/dashboard/QuickAddFab'
import { AddExpenseModal } from '@/components/expenses/AddExpenseModal'
import { StatCard } from '@/components/ui/StatCard'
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
        <div className="animate-scale-in text-5xl">💰</div>
        <h1 className="animate-fade-slide-up text-2xl font-bold text-[#f1f5f9]">
          Welkom bij Budget
        </h1>
        <p className="animate-fade-slide-up text-[#94a3b8]" style={{ '--stagger': 1 } as React.CSSProperties}>
          Stel eerst je salaris in om te beginnen.
        </p>
        <button
          onClick={() => navigate('/settings')}
          className="animate-fade-slide-up mt-2 rounded-xl bg-[#6366f1] px-6 py-3 font-semibold text-white active:scale-95 transition-transform"
          style={{ '--stagger': 2 } as React.CSSProperties}
        >
          Naar instellingen
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 pt-12 pb-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="animate-fade-slide-up text-2xl font-bold bg-gradient-to-r from-[#f1f5f9] to-[#a5b4fc] bg-clip-text text-transparent">
          Budget
        </h1>
        <button
          onClick={() => navigate('/settings')}
          className="text-[#475569] transition-transform active:scale-90 active:rotate-45"
        >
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
        <StatCard icon={Wallet} color="#6366f1" label="Salaris" value={formatEuro(salary)} stagger={1} />
        <StatCard icon={PiggyBank} color="#22c55e" label="Spaardoel" value={formatEuro(savings)} stagger={2} />
        <StatCard icon={HomeIcon} color="#f59e0b" label="Vaste lasten" value={formatEuro(fixedTotal)} stagger={3} />
        <StatCard
          icon={Sparkles}
          color="#a855f7"
          label="Vrij te besteden"
          value={formatEuro(Math.max(0, salary - savings - fixedTotal))}
          stagger={4}
        />
      </div>

      <RecentExpenses />

      <QuickAddFab />
      <AddExpenseModal />
    </div>
  )
}
