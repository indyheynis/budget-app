import { CATEGORY_COLORS, CATEGORY_LABELS, type ExpenseCategory } from '@/types'

interface BadgeProps {
  category: ExpenseCategory
  size?: 'sm' | 'md'
}

export function Badge({ category, size = 'sm' }: BadgeProps) {
  const color = CATEGORY_COLORS[category]
  const label = CATEGORY_LABELS[category]

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'}`}
      style={{ backgroundColor: `${color}2e`, color, boxShadow: `inset 0 0 0 1px ${color}55` }}
    >
      {label}
    </span>
  )
}
