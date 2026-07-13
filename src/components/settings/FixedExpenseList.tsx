import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useBudgetStore } from '@/store'
import type { FixedExpense } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { formatEuro } from '@/lib/calculations'
import { resolveVersionedAmount } from '@/lib/dateUtils'
import { FixedExpenseForm } from './FixedExpenseForm'
import { EmptyState } from '@/components/ui/EmptyState'
import { Home } from 'lucide-react'

export function FixedExpenseList() {
  const fixedExpenses = useBudgetStore((s) => s.fixedExpenses)
  const removeFixedExpense = useBudgetStore((s) => s.removeFixedExpense)

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<FixedExpense | undefined>()

  const today = new Date()

  function openEdit(fe: FixedExpense) {
    setEditing(fe)
    setFormOpen(true)
  }

  function openAdd() {
    setEditing(undefined)
    setFormOpen(true)
  }

  function handleClose() {
    setFormOpen(false)
    setEditing(undefined)
  }

  const total = fixedExpenses.reduce(
    (sum, fe) => sum + resolveVersionedAmount(fe.versions, today),
    0,
  )

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-[#f1f5f9]">Vaste lasten</h2>
          {fixedExpenses.length > 0 && (
            <p className="text-sm text-[#94a3b8]">Totaal {formatEuro(total)}/maand</p>
          )}
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 rounded-xl bg-[#6366f1]/20 px-3 py-2 text-sm font-medium text-[#6366f1] active:opacity-80"
        >
          <Plus size={16} />
          Toevoegen
        </button>
      </div>

      {fixedExpenses.length === 0 ? (
        <EmptyState
          icon={<Home size={32} />}
          title="Geen vaste lasten"
          description="Voeg huur, abonnementen en andere vaste kosten toe"
        />
      ) : (
        <div className="rounded-2xl bg-[#1e293b] divide-y divide-[#334155]/50 overflow-hidden">
          {fixedExpenses.map((fe) => {
            const amount = resolveVersionedAmount(fe.versions, today)
            return (
              <div key={fe.id} className="flex items-center gap-3 px-4 py-3">
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium text-[#f1f5f9]">{fe.name}</p>
                  <Badge category={fe.category} />
                </div>
                <span className="shrink-0 font-semibold text-[#f1f5f9]">
                  {formatEuro(amount)}
                </span>
                <button
                  onClick={() => openEdit(fe)}
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-[#94a3b8] hover:text-[#6366f1]"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => removeFixedExpense(fe.id)}
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-[#94a3b8] hover:text-[#ef4444]"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )
          })}
        </div>
      )}

      <FixedExpenseForm open={formOpen} onClose={handleClose} editing={editing} />
    </div>
  )
}
