import { NavLink } from 'react-router-dom'
import { Home, Receipt, BarChart2, Settings } from 'lucide-react'

const TABS = [
  { to: '/', icon: Home, label: 'Home', color: '#6366f1' },
  { to: '/expenses', icon: Receipt, label: 'Uitgaves', color: '#f43f5e' },
  { to: '/stats', icon: BarChart2, label: 'Stats', color: '#a855f7' },
  { to: '/settings', icon: Settings, label: 'Instellingen', color: '#f59e0b' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#1e293b] bg-[#0f172a]/95 backdrop-blur-md pb-safe">
      <div className="flex h-16 items-center justify-around">
        {TABS.map(({ to, icon: Icon, label, color }) => (
          <NavLink key={to} to={to} end={to === '/'} className="relative flex flex-col items-center gap-0.5 px-4 py-2">
            {({ isActive }) => (
              <>
                <span
                  className={`absolute inset-x-1 inset-y-0.5 rounded-xl transition-all duration-300 ${
                    isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                  }`}
                  style={{ backgroundColor: `${color}1a` }}
                />
                <Icon
                  size={22}
                  className="relative transition-colors duration-200"
                  style={{ color: isActive ? color : '#475569' }}
                />
                <span
                  className="relative text-xs font-medium transition-colors duration-200"
                  style={{ color: isActive ? color : '#475569' }}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
