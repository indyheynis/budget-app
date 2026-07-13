import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div
        className="animate-backdrop-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="animate-sheet-slide-up relative w-full rounded-t-3xl border-t border-white/10 bg-[#131a35]/95 backdrop-blur-2xl pb-safe">
        <div className="pointer-events-none absolute inset-x-0 -top-px h-24 rounded-t-3xl bg-gradient-to-b from-indigo-500/15 to-transparent" />
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-white/20" />
        <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
          <h2 className="text-lg font-bold text-[#f1f5f9]">{title}</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#94a3b8] transition-colors hover:text-[#f1f5f9] active:scale-90"
          >
            ✕
          </button>
        </div>
        <div className="max-h-[80dvh] overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  )
}
