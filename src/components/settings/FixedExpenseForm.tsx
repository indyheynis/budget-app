import { useState } from 'react'
import { useBudgetStore } from '@/store'
import type { ExpenseCategory, FixedExpense } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { CategoryPicker } from '@/components/ui/CategoryPicker'
import { firstDayOfCurrentMonth, resolveVersionedAmount } from '@/lib/dateUtils'

interface FixedExpenseFormProps {
  open: boolean
  onClose: () => void
  editing?: FixedExpense
}

export function FixedExpenseForm({ open, onClose, editing }: FixedExpenseFormProps) {
  const addFixedExpense = useBudgetStore((s) => s.addFixedExpense)
  const updateFixedExpenseAmount = useBudgetStore((s) => s.updateFixedExpenseAmount)
  const updateFixedExpenseMeta = useBudgetStore((s) => s.updateFixedExpenseMeta)

  const currentAmount = editing
    ? resolveVersionedAmount(editing.versions, new Date())
    : 0

  const [name, setName] = useState(editing?.name ?? '')
  const [category, setCategory] = useState<ExpenseCategory>(editing?.category ?? 'utilities')
  const [amount, setAmount] = useState(currentAmount > 0 ? String(currentAmount) : '')
  const [effectiveFrom, setEffectiveFrom] = useState(firstDayOfCurrentMonth())

  function reset() {
    setName(editing?.name ?? '')
    setCategory(editing?.category ?? 'utilities')
    setAmount(currentAmount > 0 ? String(currentAmount) : '')
    setEffectiveFrom(firstDayOfCurrentMonth())
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = parseFloat(amount.replace(',', '.'))
    if (!parsed || parsed <= 0 || !name.trim()) return

    if (editing) {
      updateFixedExpenseMeta(editing.id, name.trim(), category)
      updateFixedExpenseAmount(editing.id, parsed, effectiveFrom)
    } else {
      addFixedExpense(name.trim(), category, parsed, effectiveFrom)
    }
    onClose()
  }

  function handleClose() {
    reset()
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={editing ? 'Vaste last bewerken' : 'Vaste last toevoegen'}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Naam</label>
          <input
            type="text"
            placeholder="Bijv. Huur, Netflix"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none placeholder:text-[#475569] focus:ring-2 focus:ring-[#6366f1]"
            autoFocus
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Bedrag</label>
          <div className="flex items-center gap-2 rounded-xl bg-[#0f172a] px-4 py-3">
            <span className="text-xl font-semibold text-[#6366f1]">€</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0,00"
              className="flex-1 bg-transparent text-xl font-semibold text-[#f1f5f9] outline-none placeholder:text-[#475569]"
              required
            />
          </div>
        </div>

        {editing && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Nieuw bedrag geldig vanaf</label>
            <input
              type="date"
              value={effectiveFrom}
              onChange={(e) => setEffectiveFrom(e.target.value)}
              className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none focus:ring-2 focus:ring-[#6366f1]"
            />
          </div>
        )}

        {!editing && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Geldig vanaf</label>
            <input
              type="date"
              value={effectiveFrom}
              onChange={(e) => setEffectiveFrom(e.target.value)}
              className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none focus:ring-2 focus:ring-[#6366f1]"
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-[#94a3b8]">Categorie</label>
          <CategoryPicker value={category} onChange={setCategory} />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-[#6366f1] py-3.5 text-base font-semibold text-white active:opacity-80"
        >
          {editing ? 'Opslaan' : 'Toevoegen'}
        </button>
      </form>
    </Modal>
  )
}
