import React from 'react';
import { ShieldCheck, CarFront, Truck } from 'lucide-react';
import { SAFETY_NOTICES } from '../data/siteData';

function SafetyVestIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 3h8l1.5 4.5L19 9v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9l1.5-1.5L8 3z" />
      <path d="M12 3v18" />
      <path d="M5 13h14" />
      <path d="M5 17h14" />
    </svg>
  );
}

const ICONS = {
  vest: SafetyVestIcon,
  vehicle: CarFront,
  truck: Truck,
};

export default function SafetyNoticeSection() {
  return (
    <section className="py-14 sm:py-16 bg-[#FAF8F5] border-y border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FDF1E6] text-[#C86D2D] border border-[#E07A2E]/25">
              <ShieldCheck className="w-3.5 h-3.5" />
              Yard Safety Protocol
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#143225] tracking-tight">
              Safe, Fast Loading Across Every Yard
            </h2>
          </div>
          <p className="text-sm text-[#55605A] max-w-md">
            Designed to keep every homeowner, commercial driver, and Bobcat operator protected during busy yard hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAFETY_NOTICES.map((notice) => {
            const IconComponent = ICONS[notice.icon] || ShieldCheck;
            return (
              <article
                key={notice.id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-[#EAE5DC] p-6 shadow-xs hover:border-[#D7CFC2] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#143225] text-[#E07A2E] flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#EAE5DC]/80 text-[#143225]">
                      {notice.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#143225]">
                    {notice.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#55605A] leading-relaxed">
                    {notice.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
