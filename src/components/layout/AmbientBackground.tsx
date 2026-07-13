export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="animate-float-slow absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#6366f1]/35 blur-[90px]"
        style={{ animationDuration: '20s' }}
      />
      <div
        className="animate-float-slow absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#a855f7]/30 blur-[100px]"
        style={{ animationDuration: '26s', animationDelay: '-6s' }}
      />
      <div
        className="animate-float-slow absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-[#f43f5e]/22 blur-[100px]"
        style={{ animationDuration: '23s', animationDelay: '-11s' }}
      />
      <div
        className="animate-float-slow absolute bottom-1/4 -left-16 h-56 w-56 rounded-full bg-[#06b6d4]/22 blur-[90px]"
        style={{ animationDuration: '30s', animationDelay: '-3s' }}
      />
    </div>
  )
}
