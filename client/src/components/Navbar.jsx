import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Coins,
  LogOut,
  ShoppingBag,
  Sparkles,
  Repeat,
  FileText,
  MapPin,
  Menu,
  X,
  LayoutDashboard,
  BookOpen,
  GraduationCap,
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path || (path !== '/' && location.pathname.startsWith(`${path}/`));

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, authOnly: true },
    { to: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
    { to: '/skills', label: 'Skills', icon: Sparkles },
    { to: '/requests', label: 'Requests', icon: Repeat, authOnly: true },
    { to: '/ledger', label: 'Ledger', icon: FileText, authOnly: true },
    { to: '/map', label: 'Campus Map', icon: MapPin },
    { to: '/docs', label: 'Docs', icon: BookOpen },
  ];

  const visibleLinks = navLinks.filter((link) => !link.authOnly || Boolean(user));

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-8">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#4338CA] text-white flex items-center justify-center shadow-sm group-hover:bg-[#3730A3] transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base sm:text-lg text-[#0F172A] tracking-tight">
                CampusSphere
              </span>
              <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 text-[#4338CA] border border-indigo-100">
                Campus Network
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {visibleLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    active
                      ? 'bg-indigo-50 text-[#4338CA]'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#4338CA]' : 'text-[#64748B]'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              {/* Credits Badge */}
              <Link
                to="/ledger"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50/90 border border-amber-200/80 text-amber-900 hover:bg-amber-100/80 transition-colors"
                title={`${user.credits} available credits, ${user.heldCredits || 0} in escrow hold`}
              >
                <Coins className="w-4 h-4 text-[#F59E0B]" />
                <span className="text-xs font-bold tabular-nums">{user.credits ?? 10}</span>
                {user.heldCredits > 0 && (
                  <span className="text-[10px] text-amber-800 font-semibold bg-amber-200/70 px-1.5 py-0.5 rounded-md">
                    +{user.heldCredits} hold
                  </span>
                )}
                <span className="text-[11px] text-amber-800 font-medium hidden sm:inline">Credits</span>
              </Link>

              {/* User Avatar & Logout (Desktop) */}
              <div className="hidden sm:flex items-center gap-2 pl-2.5 border-l border-slate-200">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 py-1 px-2 rounded-xl hover:bg-slate-100/80 transition-colors group"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200 group-hover:border-[#4338CA] transition-colors"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#4338CA] flex items-center justify-center font-bold text-xs border border-indigo-100">
                      {user.name?.charAt(0) || 'U'}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-[#0F172A] hidden xl:inline">
                    {user.name?.split(' ')[0]}
                  </span>
                </Link>

                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 text-[#64748B] hover:text-[#F43F5E] hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="saas-btn-primary text-xs px-4 py-2"
            >
              Sign In
            </Link>
          )}

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-1.5 shadow-lg">
          {visibleLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#4338CA] text-white'
                    : 'text-[#0F172A] hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          {user && (
            <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#4338CA] flex items-center justify-center font-bold text-xs">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">{user.name}</p>
                  <p className="text-[11px] text-[#64748B]">{user.email}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#F43F5E] bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
