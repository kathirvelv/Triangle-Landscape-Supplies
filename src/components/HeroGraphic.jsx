import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, MapPin, Truck } from 'lucide-react';

const SAMPLE_LAYERS = [
  {
    name: 'Triple-Shred Hardwood Mulch',
    tag: 'From $38 / cu yd',
    color: '#3B281E',
    detail: '2–3" bed depth',
  },
  {
    name: 'Screened Organic Topsoil',
    tag: 'From $44 / cu yd',
    color: '#4A3B31',
    detail: 'Screened 3/8" loam',
  },
  {
    name: 'Carolina River Rock',
    tag: 'From $78 / cu yd',
    color: '#9B8F80',
    detail: '1"–3" washed stone',
  },
  {
    name: '#57 Crushed Granite',
    tag: 'From $58 / cu yd',
    color: '#7B8084',
    detail: 'Structural aggregate',
  },
];

export default function HeroGraphic() {
  return (
    <div className="relative rounded-3xl bg-[#143225] text-[#FAF8F5] p-6 sm:p-8 shadow-2xl border border-[#2D6A4F]/50 overflow-hidden">
      {/* Subtle Architectural Topographic Accents */}
      <svg
        className="absolute -right-12 -top-12 w-64 h-64 text-[#2D6A4F]/25 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          points="100,15 185,170 15,170"
          stroke="currentColor"
          strokeWidth="2"
        />
        <polygon
          points="100,45 158,150 42,150"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <polygon
          points="100,75 130,130 70,130"
          stroke="#E07A2E"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Card Header */}
      <div className="relative flex items-center justify-between gap-3 pb-5 border-b border-[#2D6A4F]/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#1B4332] border border-[#2D6A4F] flex items-center justify-center text-[#E07A2E]">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4A373]">
              Live Bulk Inventory
            </p>
            <p className="font-display font-bold text-sm text-white">
              4 Triangle Supply Yards
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2D6A4F]/50 text-[#FAF8F5] text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-[#E07A2E]" />
          Open Mon–Fri
        </span>
      </div>

      {/* Material Strata Grid */}
      <div className="relative mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SAMPLE_LAYERS.map((item) => (
          <Link
            key={item.name}
            to="/shop"
            className="group rounded-xl bg-[#0D2118]/75 border border-[#2D6A4F]/50 hover:border-[#E07A2E] p-3.5 transition-all flex items-center gap-3"
          >
            <div
              className="w-11 h-11 rounded-lg shrink-0 border border-white/15 shadow-inner"
              style={{ backgroundColor: item.color }}
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate group-hover:text-[#E07A2E] transition-colors">
                {item.name}
              </p>
              <p className="text-[11px] font-mono text-[#D4A373] mt-0.5">
                {item.tag}
              </p>
              <p className="text-[11px] text-[#E8DFD1]/65">{item.detail}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Yard & Fleet Summary */}
      <div className="relative mt-5 pt-5 border-t border-[#2D6A4F]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs text-[#E8DFD1]/85">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#E07A2E]" />
            <span>Bobcat Pickup & Dump Delivery</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#D4A373]" />
            <span>Raleigh • Durham • Garner • Apex</span>
          </span>
        </div>
        <Link
          to="/calculator"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E07A2E] hover:text-white transition-colors shrink-0"
        >
          <span>Estimate Yardage</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
