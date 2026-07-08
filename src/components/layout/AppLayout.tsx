import { Outlet, NavLink } from 'react-router'
import {
  Home,
  User,
  CalendarDays,
  PenLine,
  TrendingUp,
  Bot,
  HardDriveDownload,
} from 'lucide-react'

const navItems = [
  { to: '/', label: '首页', icon: Home },
  { to: '/profile', label: '档案', icon: User },
  { to: '/today', label: '今日', icon: CalendarDays },
  { to: '/log', label: '记录', icon: PenLine },
  { to: '/trends', label: '趋势', icon: TrendingUp },
  { to: '/ai-settings', label: 'AI', icon: Bot },
  { to: '/data', label: '数据', icon: HardDriveDownload },
] as const

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      {/* 侧边栏 */}
      <nav className="hidden md:flex w-52 flex-col border-r border-border bg-card p-4 gap-1">
        <div className="mb-6 px-3">
          <h1 className="text-lg font-semibold text-brand-cyan">Rebuild Me</h1>
          <p className="text-xs text-text-secondary">重建身体，重建节奏</p>
        </div>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? 'bg-card-secondary text-brand-cyan font-medium'
                  : 'text-text-secondary hover:bg-card-secondary'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* 主内容 */}
      <main className="flex-1 p-6 max-w-5xl mx-auto w-full">
        <Outlet />
      </main>

      {/* 移动端底部导航 */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around py-2">
        {navItems.slice(0, 5).map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 text-xs px-2 py-1 ${
                isActive ? 'text-brand-cyan' : 'text-text-secondary'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
