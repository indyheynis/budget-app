import { NavLink } from 'react-router-dom'
import { Home, Receipt, BarChart2, Settings } from 'lucide-react'

const TABS = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/expenses', icon: Receipt, label: 'Uitgaves' },
  { to: '/stats', icon: BarChart2, label: 'Stats' },
  { to: '/settings', icon: Settings, label: 'Instellingen' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#1e293b] bg-[#0f172a]/95 backdrop-blur-md pb-safe">
      <div className="flex h-16 items-center justify-around">
        {TABS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-4 py-2 transition-colors ${
                isActive ? 'text-[#6366f1]' : 'text-[#475569]'
              }`
            }
          >
            <Icon size={22} />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
