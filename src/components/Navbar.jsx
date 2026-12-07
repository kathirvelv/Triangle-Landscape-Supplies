import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Clock, MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, YARD_LOCATIONS } from '../data/siteData';
import { useOrder } from '../context/OrderContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { totalYards, setIsDrawerOpen, pricingTier } = useOrder();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE5DC]">
      {/* Top Regional & Operating Hours Strip */}
      <div className="bg-[#143225] text-[#E8DFD1] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#E07A2E] shrink-0" />
            <span className="truncate font-medium">
              Serving Raleigh • Durham • Garner • Apex, NC
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Mon–Fri: 7:00 AM – 4:30 PM</span>
            </span>
            <span className="text-[#EAE5DC]/40">|</span>
            <Link
              to="/locations"
              className="inline-flex items-center gap-1.5 text-[#FAF8F5] hover:text-[#E07A2E] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#E07A2E]" />
              <span>4 Regional Yards</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D2D] rounded-lg"
            aria-label="Triangle Landscape Supplies Home"
          >
            <Logo variant="dark" />
          </Link>

          {/* Center: Desktop Single-Row Navigation */}
          <nav
            className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-[#143225] text-[#FAF8F5] shadow-sm'
                      : 'text-[#1C201E]/80 hover:text-[#143225] hover:bg-[#EAE5DC]/70'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Order Estimator Button + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            {pricingTier === 'wholesale' && (
              <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FDF1E6] text-[#C86D2D] border border-[#E07A2E]/30 whitespace-nowrap">
                Wholesale Tier
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#C86D2D] hover:bg-[#B45E23] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Open Bulk Order Estimator"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Load List</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#143225] text-white text-xs font-mono font-semibold">
                {totalYards}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D7CFC2] bg-white text-[#143225] hover:bg-[#EAE5DC]/60 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EAE5DC] bg-[#FAF8F5] shadow-lg">
          <nav
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#143225] text-[#FAF8F5]'
                      : 'text-[#1C201E] hover:bg-[#EAE5DC]/70'
                  }`
                }
              >
                <span>{link.label}</span>
              </NavLink>
            ))}

            <div className="mt-3 pt-3 border-t border-[#EAE5DC] grid grid-cols-2 gap-2">
              {YARD_LOCATIONS.map((yard) => (
                <a
                  key={yard.id}
                  href={yard.phoneHref}
                  className="flex flex-col p-2.5 rounded-lg bg-white border border-[#EAE5DC] hover:border-[#C86D2D] transition-colors"
                >
                  <span className="text-xs font-bold text-[#143225]">
                    {yard.name}
                  </span>
                  <span className="text-xs font-mono text-[#C86D2D] mt-0.5">
                    {yard.phone}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
