import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import {
  Sprout,
  ShoppingCart,
  User,
  LogOut,
  Menu,
  X,
  Compass,
  Package,
  Truck,
  ShieldCheck,
  ChevronDown,
  Code2
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout, switchRole } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'farmer':
        return '/farmer/dashboard';
      case 'delivery':
        return '/delivery/dashboard';
      case 'admin':
        return '/admin/dashboard';
      case 'buyer':
      default:
        return '/buyer/dashboard';
    }
  };

  const roleLabels = {
    farmer: { label: 'Farmer', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    buyer: { label: 'Buyer', color: 'bg-blue-100 text-blue-800 border-blue-300' },
    delivery: { label: 'Delivery Partner', color: 'bg-amber-100 text-amber-800 border-amber-300' },
    admin: { label: 'Admin', color: 'bg-purple-100 text-purple-800 border-purple-300' }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tagline */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">Agri</span>
                <span className="font-extrabold text-xl tracking-tight text-emerald-600">Connect</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 block -mt-1">
                Direct Farm Trade
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <Link to="/marketplace" className="hover:text-emerald-600 flex items-center space-x-1 transition-colors">
              <Compass className="w-4 h-4" />
              <span>Marketplace</span>
            </Link>
            <Link to="/track" className="hover:text-emerald-600 flex items-center space-x-1 transition-colors">
              <Package className="w-4 h-4" />
              <span>Track Orders</span>
            </Link>
            <Link to="/se-tools" className="hover:text-emerald-600 flex items-center space-x-1 transition-colors">
              <Code2 className="w-4 h-4" />
              <span>SE Tools</span>
            </Link>
            {user && (
              <Link to={getDashboardPath()} className="hover:text-emerald-600 font-semibold text-emerald-700 flex items-center space-x-1 transition-colors">
                <span>My Dashboard</span>
              </Link>
            )}
          </nav>

          {/* Role Switcher Pill & Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Quick Demo Role Switcher (Essential for College Presentation) */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-1.5 text-xs font-semibold py-1.5 px-3 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 transition-colors"
                title="Switch role for demo"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Role:</span>
                <span className="capitalize font-bold text-emerald-700">
                  {user ? user.role : 'Guest'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 text-xs">
                  <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Switch Demo Role
                  </div>
                  <button
                    onClick={() => { switchRole('farmer'); setRoleDropdownOpen(false); navigate('/farmer/dashboard'); }}
                    className="w-full text-left px-3 py-2 hover:bg-emerald-50 flex items-center justify-between text-slate-700"
                  >
                    <span>🌾 Farmer (Rameshwar)</span>
                    {user?.role === 'farmer' && <span className="text-emerald-600 font-bold">✓</span>}
                  </button>
                  <button
                    onClick={() => { switchRole('buyer'); setRoleDropdownOpen(false); navigate('/marketplace'); }}
                    className="w-full text-left px-3 py-2 hover:bg-emerald-50 flex items-center justify-between text-slate-700"
                  >
                    <span>🛒 Buyer (Priya)</span>
                    {user?.role === 'buyer' && <span className="text-emerald-600 font-bold">✓</span>}
                  </button>
                  <button
                    onClick={() => { switchRole('delivery'); setRoleDropdownOpen(false); navigate('/delivery/dashboard'); }}
                    className="w-full text-left px-3 py-2 hover:bg-emerald-50 flex items-center justify-between text-slate-700"
                  >
                    <span>🚚 Delivery (Vikram)</span>
                    {user?.role === 'delivery' && <span className="text-emerald-600 font-bold">✓</span>}
                  </button>
                  <button
                    onClick={() => { switchRole('admin'); setRoleDropdownOpen(false); navigate('/admin/dashboard'); }}
                    className="w-full text-left px-3 py-2 hover:bg-emerald-50 flex items-center justify-between text-slate-700"
                  >
                    <span>🛡️ Admin (Dr. Arvind)</span>
                    {user?.role === 'admin' && <span className="text-emerald-600 font-bold">✓</span>}
                  </button>
                </div>
              )}
            </div>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-slate-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
              title="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth Button or User Menu */}
            {user ? (
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
                <Link
                  to={getDashboardPath()}
                  className="flex items-center space-x-2 text-sm font-semibold text-slate-800 hover:text-emerald-600"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                    alt={user.fullName}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500"
                  />
                  <div className="text-left hidden xl:block">
                    <p className="text-xs font-bold leading-none">{user.fullName}</p>
                    <p className="text-[10px] text-slate-500 capitalize">{user.role}</p>
                  </div>
                </Link>
                <button
                  onClick={logout}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="text-xs font-bold px-3 py-2 text-slate-700 hover:text-emerald-700"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="text-xs font-bold px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-sm shadow-emerald-600/30 transition-all hover:shadow"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Link to="/cart" className="relative p-2 text-slate-700">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-emerald-600"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <div className="space-y-1">
            <Link
              to="/marketplace"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Browse Marketplace
            </Link>
            <Link
              to="/track"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Track Deliveries
            </Link>
            <Link
              to="/se-tools"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Software Engineering Tools
            </Link>
            {user && (
              <Link
                to={getDashboardPath()}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md font-medium text-emerald-700 bg-emerald-50 font-bold"
              >
                Open {user.role.toUpperCase()} Dashboard
              </Link>
            )}
          </div>

          {/* Mobile Role Switcher */}
          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Switch Demo Role</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { switchRole('farmer'); setMobileMenuOpen(false); navigate('/farmer/dashboard'); }}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-left"
              >
                🌾 Farmer
              </button>
              <button
                onClick={() => { switchRole('buyer'); setMobileMenuOpen(false); navigate('/marketplace'); }}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-blue-200 bg-blue-50 text-blue-800 text-left"
              >
                🛒 Buyer
              </button>
              <button
                onClick={() => { switchRole('delivery'); setMobileMenuOpen(false); navigate('/delivery/dashboard'); }}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-amber-200 bg-amber-50 text-amber-800 text-left"
              >
                🚚 Delivery
              </button>
              <button
                onClick={() => { switchRole('admin'); setMobileMenuOpen(false); navigate('/admin/dashboard'); }}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-purple-200 bg-purple-50 text-purple-800 text-left"
              >
                🛡️ Admin
              </button>
            </div>
          </div>

          {/* Mobile Auth button */}
          <div className="pt-2 border-t border-slate-100">
            {user ? (
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg"
              >
                Sign Out ({user.fullName})
              </button>
            ) : (
              <div className="flex space-x-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 text-sm font-bold border border-slate-300 rounded-lg text-slate-700"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 text-sm font-bold bg-emerald-600 text-white rounded-lg"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
