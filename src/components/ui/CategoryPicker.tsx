import { CATEGORY_COLORS, CATEGORY_LABELS, type ExpenseCategory } from '@/types'

const CATEGORIES = Object.keys(CATEGORY_LABELS) as ExpenseCategory[]

interface CategoryPickerProps {
  value: ExpenseCategory
  onChange: (cat: ExpenseCategory) => void
}

export function CategoryPicker({ value, onChange }: CategoryPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => {
        const color = CATEGORY_COLORS[cat]
        const selected = value === cat
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
              selected ? 'scale-110 shadow-md' : 'active:scale-95'
            }`}
            style={
              selected
                ? { backgroundColor: color, color: '#fff', boxShadow: `0 4px 12px ${color}55` }
                : { backgroundColor: `${color}22`, color }
            }
          >
            {CATEGORY_LABELS[cat]}
          </button>
        )
      })}
    </div>
  )
}
