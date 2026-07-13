import { SalaryForm } from '@/components/settings/SalaryForm'
import { SavingsGoalForm } from '@/components/settings/SavingsGoalForm'
import { FixedExpenseList } from '@/components/settings/FixedExpenseList'
import { useWeeklyBudget } from '@/hooks/useWeeklyBudget'
import { formatEuro } from '@/lib/calculations'

export function SettingsPage() {
  const { current } = useWeeklyBudget()

  return (
    <div className="px-4 pt-12 pb-4 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-[#f1f5f9]">Instellingen</h1>

      {current && (
        <div className="rounded-2xl bg-[#6366f1]/10 border border-[#6366f1]/30 px-4 py-3">
          <p className="text-sm text-[#94a3b8]">Weekbudget</p>
          <p className="text-xl font-bold text-[#6366f1]">
            {formatEuro(current.weeklyBudget)}
            <span className="ml-1 text-sm font-normal text-[#94a3b8]">per week</span>
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">Inkomen & sparen</h2>
        <SalaryForm />
        <SavingsGoalForm />
      </div>

      <div className="flex flex-col gap-3">
        <FixedExpenseList />
      </div>
    </div>
  )
}
