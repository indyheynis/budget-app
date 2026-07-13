import { Trash2, Pencil } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import type { ExpenseEntry } from '@/types'
import { formatEuro } from '@/lib/calculations'

interface ExpenseItemProps {
  entry: ExpenseEntry
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export function ExpenseItem({ entry, onEdit, onDelete }: ExpenseItemProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="flex-1 min-w-0">
        <p className="truncate font-medium text-[#f1f5f9]">
          {entry.description || '—'}
        </p>
        <Badge category={entry.category} />
      </div>
      <span className="shrink-0 font-semibold text-[#f1f5f9]">
        {formatEuro(entry.amount)}
      </span>
      <button
        onClick={() => onEdit(entry.id)}
        className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-[#94a3b8] hover:text-[#6366f1] active:opacity-70"
      >
        <Pencil size={15} />
      </button>
      <button
        onClick={() => onDelete(entry.id)}
        className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-[#94a3b8] hover:text-[#ef4444] active:opacity-70"
      >
        <Trash2 size={15} />
      </button>
    </div>
  )
}
