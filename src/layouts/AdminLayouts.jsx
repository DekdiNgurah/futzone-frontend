import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  QrCode,
  Trophy,
  Users,
  Sparkles,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const isSuperAdmin = user?.role === 'super_admin';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    {
      label: 'Dashboard',
      to: '/admin/dashboard',
      icon: LayoutDashboard,
      roles: ['super_admin', 'staff'],
    },
    {
      label: 'Data Booking',
      to: '/admin/bookings',
      icon: CalendarCheck,
      roles: ['super_admin', 'staff'],
    },
    {
      label: 'Check-in Tiket',
      to: '/admin/checkin',
      icon: QrCode,
      roles: ['super_admin', 'staff'],
    },
    {
      label: 'Master Lapangan',
      to: '/admin/fields',
      icon: Trophy,
      roles: ['super_admin'],
    },
    {
      label: 'Manajemen Staff',
      to: '/admin/staff',
      icon: Users,
      roles: ['super_admin'],
    },
    {
      label: 'AI Booking Insight',
      to: '/admin/insights',
      icon: Sparkles,
      roles: ['super_admin'],
    },
  ];

  const allowedMenus = navItems.filter((item) => item.roles.includes(user?.role));

  return (
    <div className="min-h-screen flex bg-zinc-50 text-zinc-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-zinc-200 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-zinc-200">
            <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-emerald-700">
              <ShieldCheck className="w-6 h-6" />
              <span>FUTSAL ADMIN</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-medium">
              {isSuperAdmin ? 'Super Admin Panel' : 'Staff Operasional'}
            </p>
          </div>

          <nav className="p-4 space-y-1">
            {allowedMenus.map((menu) => {
              const Icon = menu.icon;
              return (
                <NavLink
                  key={menu.to}
                  to={menu.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{menu.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-zinc-200">
          <div className="mb-3 px-2">
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}