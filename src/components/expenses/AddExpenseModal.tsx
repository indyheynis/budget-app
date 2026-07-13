import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import { CategoryPicker } from '@/components/ui/CategoryPicker'
import { useBudgetStore } from '@/store'
import type { ExpenseCategory } from '@/types'
import { formatDate } from '@/lib/dateUtils'

export function AddExpenseModal() {
  const isOpen = useBudgetStore((s) => s.isAddExpenseOpen)
  const editingId = useBudgetStore((s) => s.editingEntryId)
  const entries = useBudgetStore((s) => s.entries)
  const addEntry = useBudgetStore((s) => s.addEntry)
  const updateEntry = useBudgetStore((s) => s.updateEntry)
  const close = useBudgetStore((s) => s.closeAddExpense)

  const editing = editingId ? entries.find((e) => e.id === editingId) : null

  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<ExpenseCategory>('food')
  const [date, setDate] = useState(formatDate(new Date()))

  useEffect(() => {
    if (isOpen) {
      if (editing) {
        setAmount(String(editing.amount))
        setDescription(editing.description)
        setCategory(editing.category)
        setDate(editing.date)
      } else {
        setAmount('')
        setDescription('')
        setCategory('food')
        setDate(formatDate(new Date()))
      }
    }
  }, [isOpen, editing])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = parseFloat(amount.replace(',', '.'))
    if (!parsed || parsed <= 0) return

    const data = {
      amount: Math.round(parsed * 100) / 100,
      description: description.trim(),
      category,
      date,
    }

    if (editing) {
      updateEntry(editing.id, data)
    } else {
      addEntry(data)
    }
    close()
  }

  return (
    <Modal
      open={isOpen}
      onClose={close}
      title={editing ? 'Uitgave bewerken' : 'Uitgave toevoegen'}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Bedrag</label>
          <div className="flex items-center gap-2 rounded-xl bg-[#0f172a] px-4 py-3">
            <span className="text-xl font-semibold text-[#6366f1]">€</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              inputMode="decimal"
              placeholder="0,00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 bg-transparent text-xl font-semibold text-[#f1f5f9] outline-none placeholder:text-[#475569]"
              autoFocus
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Omschrijving</label>
          <input
            type="text"
            placeholder="Bijv. Albert Heijn"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none placeholder:text-[#475569] focus:ring-2 focus:ring-[#6366f1]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Datum</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none focus:ring-2 focus:ring-[#6366f1]"
            required
          />
        </div>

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
