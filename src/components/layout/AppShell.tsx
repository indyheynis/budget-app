import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'
import { AmbientBackground } from './AmbientBackground'

export function AppShell() {
  return (
    <>
      <AmbientBackground />
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      <BottomNav />
    </>
  )
}
