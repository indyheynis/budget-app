import {
  Home,
  UtensilsCrossed,
  Car,
  HeartPulse,
  Popcorn,
  Shirt,
  Zap,
  Repeat,
  MoreHorizontal,
  type LucideIcon,
} from 'lucide-react'
import { CATEGORY_COLORS, type ExpenseCategory } from '@/types'

const CATEGORY_ICONS: Record<ExpenseCategory, LucideIcon> = {
  housing: Home,
  food: UtensilsCrossed,
  transport: Car,
  health: HeartPulse,
  entertainment: Popcorn,
  clothing: Shirt,
  utilities: Zap,
  subscriptions: Repeat,
  other: MoreHorizontal,
}

function lighten(hex: string, amount = 40): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, ((n >> 16) & 0xff) + amount)
  const g = Math.min(255, ((n >> 8) & 0xff) + amount)
  const b = Math.min(255, (n & 0xff) + amount)
  return `rgb(${r}, ${g}, ${b})`
}

interface CategoryIconProps {
  category: ExpenseCategory
  size?: 'sm' | 'md'
}

export function CategoryIcon({ category, size = 'md' }: CategoryIconProps) {
  const color = CATEGORY_COLORS[category]
  const Icon = CATEGORY_ICONS[category]
  const box = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12'
  const iconSize = size === 'sm' ? 17 : 20

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl ${box}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${lighten(color)}, ${color})`,
        boxShadow: `0 6px 16px -4px ${color}80`,
      }}
    >
      <Icon size={iconSize} className="text-white drop-shadow" strokeWidth={2.4} />
    </div>
  )
}
