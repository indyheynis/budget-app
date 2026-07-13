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
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full rounded-t-3xl bg-[#1e293b] pb-safe">
        <div className="flex items-center justify-between border-b border-[#334155] px-5 py-4">
          <h2 className="text-lg font-semibold text-[#f1f5f9]">{title}</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#334155] text-[#94a3b8] hover:text-[#f1f5f9]"
          >
            ✕
          </button>
        </div>
        <div className="max-h-[80dvh] overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  )
}
