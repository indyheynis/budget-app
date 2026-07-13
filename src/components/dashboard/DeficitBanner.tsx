import { AlertTriangle } from 'lucide-react'
import { formatEuro } from '@/lib/calculations'

interface DeficitBannerProps {
  carryOver: number
}

export function DeficitBanner({ carryOver }: DeficitBannerProps) {
  if (carryOver <= 0) return null

  return (
    <div className="animate-fade-slide-up flex items-center gap-3 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30 px-4 py-3">
      <AlertTriangle size={18} className="shrink-0 text-[#f59e0b]" />
      <p className="text-sm text-[#f59e0b]">
        <span className="font-semibold">{formatEuro(carryOver)}</span> meegenomen van vorige week
      </p>
    </div>
  )
}
