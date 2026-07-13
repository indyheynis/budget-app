interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description?: string
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="animate-fade-slide-up flex flex-col items-center justify-center py-16 text-center">
      <div className="animate-scale-in mb-4 text-[#334155]" style={{ '--stagger': 1 } as React.CSSProperties}>
        {icon}
      </div>
      <p className="mb-1 font-semibold text-[#f1f5f9]">{title}</p>
      {description && <p className="text-sm text-[#94a3b8]">{description}</p>}
    </div>
  )
}
