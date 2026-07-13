import { useState } from 'react'
import { useBudgetStore } from '@/store'
import { formatEuro } from '@/lib/calculations'
import { firstDayOfCurrentMonth, resolveVersionedAmount } from '@/lib/dateUtils'
import { Modal } from '@/components/ui/Modal'

export function SalaryForm() {
  const settings = useBudgetStore((s) => s.settings)
  const setSalary = useBudgetStore((s) => s.setSalary)

  const currentSalary = resolveVersionedAmount(settings.salaryVersions, new Date())
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState(String(currentSalary || ''))
  const [effectiveFrom, setEffectiveFrom] = useState(firstDayOfCurrentMonth())

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = parseFloat(amount.replace(',', '.'))
    if (!parsed || parsed <= 0) return
    setSalary(parsed, effectiveFrom)
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => {
          setAmount(String(currentSalary || ''))
          setOpen(true)
        }}
        className="flex w-full items-center justify-between rounded-2xl bg-[#1e293b] px-4 py-4 active:opacity-80"
      >
        <div className="text-left">
          <p className="text-sm text-[#94a3b8]">Netto maandsalaris</p>
          <p className="text-lg font-semibold text-[#f1f5f9]">
            {currentSalary > 0 ? formatEuro(currentSalary) : 'Niet ingesteld'}
          </p>
        </div>
        <span className="text-[#6366f1] text-sm font-medium">Wijzigen</span>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Salaris instellen">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Netto maandbedrag</label>
            <div className="flex items-center gap-2 rounded-xl bg-[#0f172a] px-4 py-3">
              <span className="text-xl font-semibold text-[#6366f1]">€</span>
              <input
                type="number"
                step="0.01"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0,00"
                className="flex-1 bg-transparent text-xl font-semibold text-[#f1f5f9] outline-none placeholder:text-[#475569]"
                autoFocus
                required
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Ingangsdatum</label>
            <input
              type="date"
              value={effectiveFrom}
              onChange={(e) => setEffectiveFrom(e.target.value)}
              className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none focus:ring-2 focus:ring-[#6366f1]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#6366f1] py-3.5 text-base font-semibold text-white active:opacity-80"
          >
            Opslaan
          </button>
        </form>
      </Modal>
    </>
  )
}
