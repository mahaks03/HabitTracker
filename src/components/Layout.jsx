import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  CalendarCheck,
  ChartNoAxesColumn,
  LayoutDashboard,
  LogOut,
  Settings,
  Sprout
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

// Sidebar navigation links
const links = [
  ['/', 'Today', LayoutDashboard],
  ['/habits', 'My Habits', Sprout],
  ['/stats', 'Statistics', ChartNoAxesColumn],
  ['/settings', 'Settings', Settings]
]

export function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <CalendarCheck size={20} />
          </span>
          habit<span>flow</span>
        </NavLink>

        <div className="side-label">WORKSPACE</div>

        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className="sidebar-bottom">
          <div className="side-tip">
            <div>✦ A little progress each day adds up.</div>
          </div>

          <div className="user-row">
            <div className="avatar">
              {user?.name?.[0]?.toUpperCase()}
            </div>

            <div className="user-meta">
              <b>{user?.name}</b>
              <small>Personal space</small>
            </div>

            <button
              className="icon-btn"
              title="Log out"
              onClick={handleLogout}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-area">
        <header className="topbar">
          <span>YOUR PERSONAL GROWTH SPACE</span>

          <span className="today-chip">
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'short',
              day: 'numeric'
            })}
          </span>
        </header>

        <div className="page-content">
          <Outlet />
        </div>

        <footer>
          Small steps. Remarkable change. <span>✦</span>
        </footer>
      </main>

    </div>
  )
}