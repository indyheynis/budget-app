import type { LucideIcon } from 'lucide-react'

function lighten(hex: string, amount = 45): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, ((n >> 16) & 0xff) + amount)
  const g = Math.min(255, ((n >> 8) & 0xff) + amount)
  const b = Math.min(255, (n & 0xff) + amount)
  return `rgb(${r}, ${g}, ${b})`
}

interface StatCardProps {
  icon: LucideIcon
  color: string
  label: string
  value: string
  stagger?: number
}

export function StatCard({ icon: Icon, color, label, value, stagger = 0 }: StatCardProps) {
  return (
    <div
      className="animate-pop-in group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition-transform duration-200 active:scale-[0.97]"
      style={{ '--stagger': stagger, boxShadow: `0 10px 30px -18px ${color}` } as React.CSSProperties}
    >
      <div
        className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-40 blur-2xl transition-opacity duration-300 group-active:opacity-70"
        style={{ backgroundColor: color }}
      />
      <div className="relative">
        <div
          className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
          style={{
            backgroundImage: `linear-gradient(135deg, ${lighten(color)}, ${color})`,
            boxShadow: `0 6px 16px -4px ${color}90`,
          }}
        >
          <Icon size={19} className="text-white" strokeWidth={2.4} />
        </div>
        <p className="text-xs font-medium text-[#94a3b8]">{label}</p>
        <p
          className="mt-0.5 bg-clip-text text-lg font-bold text-transparent tabular-nums"
          style={{ backgroundImage: `linear-gradient(120deg, #ffffff, ${lighten(color, 70)})` }}
        >
          {value}
        </p>
      </div>
    </div>
  )
}
