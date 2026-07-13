import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useBudgetStore } from '@/store'
import { formatEuro } from '@/lib/calculations'
import {
  currentMonthStr,
  monthToEffectiveFrom,
  effectiveFromToMonth,
  formatMonthStr,
  resolveVersion,
  formatDate,
} from '@/lib/dateUtils'
import { Modal } from '@/components/ui/Modal'

export function SalaryForm() {
  const settings = useBudgetStore((s) => s.settings)
  const setSalary = useBudgetStore((s) => s.setSalary)
  const removeSalaryVersion = useBudgetStore((s) => s.removeSalaryVersion)

  const now = new Date()
  const todayStr = formatDate(now)
  const activeVersion = resolveVersion(settings.salaryVersions, now)
  const currentSalary = activeVersion?.amount ?? 0

  const [open, setOpen] = useState(false)
  const [month, setMonth] = useState(currentMonthStr())
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  function openModal() {
    const thisMonth = currentMonthStr()
    setMonth(thisMonth)
    const existing = settings.salaryVersions.find(
      (v) => effectiveFromToMonth(v.effectiveFrom) === thisMonth,
    )
    // Prefill with this month's value if set, otherwise the carried-forward salary.
    setAmount(existing ? String(existing.amount) : currentSalary ? String(currentSalary) : '')
    setError('')
    setOpen(true)
  }

  function editMonth(effectiveFrom: string, amt: number) {
    setMonth(effectiveFromToMonth(effectiveFrom))
    setAmount(String(amt))
    setError('')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = parseFloat(amount.replace(',', '.'))
    if (!parsed || parsed <= 0) {
      setError('Vul een geldig bedrag in')
      return
    }
    if (!month) {
      setError('Kies een maand')
      return
    }
    setSalary(parsed, monthToEffectiveFrom(month))
    setOpen(false)
  }

  const monthsDesc = [...settings.salaryVersions].sort((a, b) =>
    b.effectiveFrom.localeCompare(a.effectiveFrom),
  )

  return (
    <>
      <button
        onClick={openModal}
        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur-xl transition-transform active:scale-[0.98]"
      >
        <div className="text-left">
          <p className="text-sm text-[#94a3b8]">Netto maandsalaris</p>
          <p className="text-lg font-bold text-[#f1f5f9]">
            {currentSalary > 0 ? formatEuro(currentSalary) : 'Niet ingesteld'}
          </p>
          {currentSalary > 0 && activeVersion && (
            <p className="mt-0.5 text-xs text-[#64748b]">
              vanaf {formatMonthStr(effectiveFromToMonth(activeVersion.effectiveFrom))}
            </p>
          )}
        </div>
        <span className="text-sm font-semibold text-[#818cf8]">Wijzigen</span>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Salaris per maand">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">Maand</label>
            <input
              type="month"
              value={month}
              onChange={(e) => {
                setMonth(e.target.value)
                setError('')
              }}
              className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-[#f1f5f9] outline-none focus:ring-2 focus:ring-[#6366f1]"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#94a3b8]">
              Netto salaris deze maand
            </label>
            <div className="flex items-center gap-2 rounded-xl bg-[#0f172a] px-4 py-3">
              <span className="text-xl font-semibold text-[#6366f1]">€</span>
              <input
                type="number"
                step="0.01"
                min="1"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setError('')
                }}
                placeholder="0,00"
                className="flex-1 bg-transparent text-xl font-semibold text-[#f1f5f9] outline-none placeholder:text-[#475569]"
                autoFocus
                required
              />
            </div>
          </div>
          {error && <p className="-mt-1 text-sm font-medium text-[#f43f5e]">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-[linear-gradient(135deg,#818cf8,#6366f1)] py-3.5 text-base font-semibold text-white transition-transform active:scale-[0.98]"
          >
            Opslaan
          </button>
        </form>

        {monthsDesc.length > 0 && (
          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
              Ingestelde maanden
            </p>
            <div className="flex flex-col divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
              {monthsDesc.map((v) => {
                const isFuture = v.effectiveFrom > todayStr
                return (
                  <div key={v.effectiveFrom} className="flex items-center gap-2 px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => editMonth(v.effectiveFrom, v.amount)}
                      className="flex flex-1 items-center justify-between gap-2 text-left"
                    >
                      <span className="flex items-center gap-2 text-sm text-[#f1f5f9]">
                        {formatMonthStr(effectiveFromToMonth(v.effectiveFrom))}
                        {isFuture && (
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                            toekomstig
                          </span>
                        )}
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-[#f1f5f9]">
                        {formatEuro(v.amount)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSalaryVersion(v.effectiveFrom)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#64748b] transition-colors hover:text-[#f43f5e] active:scale-90"
                      aria-label="Verwijderen"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
