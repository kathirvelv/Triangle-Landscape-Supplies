import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, OPERATING_HOURS, YARD_LOCATIONS } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-[#143225] text-[#E8DFD1] border-t border-[#1B4332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <Logo variant="light" />
              <p className="mt-4 text-sm text-[#E8DFD1]/80 leading-relaxed max-w-sm">
                The Triangle's first choice for premium mulch, stone, soil, sand, and gravel. Open to the public for retail pickup and local delivery, with dedicated wholesale tiers for licensed commercial contractors.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#D4A373]">
              <span className="w-2 h-2 rounded-full bg-[#E07A2E]" />
              <span>4 Regional Supply Yards Across Central North Carolina</span>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A373] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#FAF8F5]/85 hover:text-[#E07A2E] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regional Yards */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A373] mb-4">
              Regional Yards
            </h3>
            <ul className="space-y-3">
              {YARD_LOCATIONS.map((yard) => (
                <li key={yard.id} className="text-sm">
                  <div className="font-semibold text-[#FAF8F5] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E07A2E] shrink-0" />
                    <span>{yard.name}</span>
                  </div>
                  <div className="text-xs text-[#E8DFD1]/70 pl-5 mt-0.5">
                    {yard.address}
                  </div>
                  <a
                    href={yard.phoneHref}
                    className="text-xs font-mono text-[#D4A373] hover:text-[#FAF8F5] pl-5 inline-flex items-center gap-1 mt-0.5 transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{yard.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Operating Hours & Wholesale */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A373] mb-4">
              Standard Operating Hours
            </h3>
            <div className="rounded-xl bg-[#0D2118]/70 border border-[#2D6A4F]/50 p-4 space-y-2.5">
              {OPERATING_HOURS.map((item) => (
                <div
                  key={item.day}
                  className="flex items-start justify-between gap-2 text-xs"
                >
                  <span className="font-semibold text-[#FAF8F5] flex items-center gap-1.5 shrink-0">
                    <Clock className="w-3.5 h-3.5 text-[#E07A2E]" />
                    {item.day}
                  </span>
                  <span
                    className={`text-right ${
                      item.open ? 'text-[#E8DFD1]' : 'text-[#D4A373]'
                    }`}
                  >
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
            <Link
              to="/contractor-hub"
              className="mt-4 w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#C86D2D] hover:bg-[#B45E23] text-white text-xs font-semibold transition-colors"
            >
              <span>Apply for Wholesale Pricing</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#2D6A4F]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFD1]/65">
          <p>
            © {new Date().getFullYear()} Triangle Landscape Supplies. All rights reserved.
          </p>
          <p>
            Open trucks & trailers loaded safely via Bobcat • Check into main office upon arrival.
          </p>
        </div>
      </div>
    </footer>
  );
}
