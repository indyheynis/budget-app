import { Plus } from 'lucide-react'
import { useBudgetStore } from '@/store'

export function QuickAddFab() {
  const open = useBudgetStore((s) => s.openAddExpense)

  return (
    <div className="animate-scale-in fixed bottom-20 right-4 z-30">
      <span className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#a855f7]" />
      <button
        onClick={open}
        className="animate-gradient-pan relative flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,#818cf8,#a855f7,#ec4899)] shadow-lg shadow-fuchsia-500/40 transition-transform active:scale-90"
        aria-label="Uitgave toevoegen"
      >
        <Plus size={28} className="text-white" strokeWidth={2.8} />
      </button>
    </div>
  )
}
