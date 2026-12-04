import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  PlusCircle,
  ShoppingCart,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAdminAuth } from '../context/AdminAuthContext';
import AdminLoginPage from '../pages/admin/AdminLoginPage';
import StoreLogo from '../components/common/StoreLogo';

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'All Products', icon: Package },
  { to: '/admin/products/new', label: 'Add Product', icon: PlusCircle },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/reviews', label: 'Customer Reviews', icon: MessageSquare },
];

export default function AdminLayout() {
  const { session, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!session?.isAuthenticated) {
    return <AdminLoginPage />;
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-[#E8DED0]">
      <div className="p-5 border-b border-[#E8DED0]">
        <StoreLogo size="sm" />
        <span className="mt-2 inline-block text-[10px] uppercase tracking-[0.2em] text-[#9A8065] font-semibold">
          Owner Management
        </span>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-sm text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#242321] text-[#F8F5F0]'
                    : 'text-[#242321]/80 hover:bg-[#F8F5F0] hover:text-[#242321]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              {item.label}
            </NavLink>
          );
        })}

        <div className="pt-3 mt-3 border-t border-[#E8DED0]">
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-sm text-sm font-medium text-[#9A8065] hover:bg-[#F8F5F0] transition-colors"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            View Store
          </Link>
        </div>
      </nav>

      <div className="p-3 border-t border-[#E8DED0]">
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-sm text-sm font-medium text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-[#242321]/45"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="relative z-10 w-64 h-full shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-3 p-1.5 text-[#242321]"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E8DED0] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#242321]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs uppercase tracking-[0.2em] text-[#242321]/60 font-medium">
              Shop Owner Control Panel
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs font-medium text-[#9A8065] hover:text-[#242321] inline-flex items-center gap-1"
            >
              View Store <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

