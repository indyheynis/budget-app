import { Plus } from 'lucide-react'
import { useBudgetStore } from '@/store'

export function QuickAddFab() {
  const open = useBudgetStore((s) => s.openAddExpense)

  return (
    <button
      onClick={open}
      className="fixed bottom-20 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#6366f1] shadow-lg shadow-[#6366f1]/40 active:scale-95 transition-transform"
      aria-label="Uitgave toevoegen"
    >
      <Plus size={24} className="text-white" />
    </button>
  )
}
