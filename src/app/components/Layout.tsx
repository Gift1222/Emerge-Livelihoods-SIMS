import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  Package,
  Users,
  ClipboardCheck,
  CheckCircle,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import NotificationPanel from './NotificationPanel';
import type { UserRole } from '../types';

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    roles: ['Admin', 'Employee'] as UserRole[]
  },
  {
    name: 'Inventory Management',
    href: '/inventory',
    icon: Package,
    roles: ['Admin'] as UserRole[]
  },
  {
    name: 'Asset Assignments',
    href: '/assignments',
    icon: ClipboardCheck,
    roles: ['Admin'] as UserRole[]
  },
  {
    name: 'My Assignments',
    href: '/my-assignments',
    icon: ClipboardCheck,
    roles: ['Employee'] as UserRole[]
  },
  {
    name: 'Approvals',
    href: '/approvals',
    icon: CheckCircle,
    roles: ['Admin'] as UserRole[]
  },
  {
    name: 'Condition Monitoring',
    href: '/condition',
    icon: Settings,
    roles: ['Admin'] as UserRole[]
  },
  {
    name: 'Reports & Analytics',
    href: '/reports',
    icon: BarChart3,
    roles: ['Admin'] as UserRole[]
  },
  {
    name: 'User Management',
    href: '/users',
    icon: Users,
    roles: ['Admin'] as UserRole[]
  },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, hasPermission } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const visibleNavigation = navigation.filter(item =>
    hasPermission(item.roles)
  );

  return (
    <div className="h-screen flex bg-slate-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 text-white
        transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `} style={{ backgroundColor: '#3B4167' }}>
        <div className="h-full flex flex-col">
          <div className="p-4 flex items-center justify-between border-b" style={{ borderColor: '#4C808A' }}>
            <div className="flex items-center gap-3">
              <img
                src="https://emergelivelihoods.org/wp-content/uploads/2024/11/cropped-livelihoods-Logo.png"
                alt="Emerge Livelihoods"
                className="h-8 w-auto brightness-0 invert"
              />
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 hover:bg-slate-800 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {visibleNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors"
                  style={{
                    backgroundColor: isActive ? '#4C808A' : 'transparent',
                    color: isActive ? '#ffffff' : '#D1D5DB'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#4E5480';
                      e.currentTarget.style.color = '#ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#D1D5DB';
                    }
                  }}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t" style={{ borderColor: '#4C808A' }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4C808A' }}>
                <span className="font-semibold">{user.fullName.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{user.fullName}</p>
                <p className="text-xs text-slate-400">{user.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors"
              style={{ color: '#D1D5DB' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#4E5480';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#D1D5DB';
              }}
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 lg:py-4">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg flex-shrink-0"
            >
              <Menu className="w-6 h-6" />
            </button>

            <span className="lg:hidden font-semibold text-sm truncate" style={{ color: '#3B4167' }}>
              Emerge Livelihoods SIMS
            </span>

            <div className="hidden lg:block flex-1" />

            <div className="flex items-center gap-3 flex-shrink-0">
              {user.role === 'Employee' && <NotificationPanel />}
              <div className="hidden lg:block text-right">
                <p className="font-medium text-sm">{user.fullName}</p>
                <p className="text-xs text-slate-500">{user.department}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
