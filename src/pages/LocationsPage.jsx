import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { OPERATING_HOURS, YARD_LOCATIONS } from '../data/siteData';
import { useOrder } from '../context/OrderContext';
import SafetyNoticeSection from '../components/SafetyNoticeSection';

export default function LocationsPage() {
  const { selectedYard, setSelectedYard } = useOrder();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#143225] text-[#FAF8F5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold uppercase tracking-wider text-[#D4A373]">
                <MapPin className="w-3.5 h-3.5 text-[#E07A2E]" />
                Multi-Location Yard Directory
              </span>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Raleigh, Durham, Garner & Apex Yards
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#E8DFD1]/80 max-w-2xl leading-relaxed">
                Visit any of our four regional supply yards for product display tables, Bobcat open-truck loading, or local delivery dispatch across Central North Carolina.
              </p>
            </div>

            {/* Standard Operating Hours Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0D2118]/90 border border-[#2D6A4F]/60 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4A373] mb-4">
                  <Clock className="w-4 h-4 text-[#E07A2E]" />
                  <span>Standard Operating Hours (All Locations)</span>
                </div>
                <div className="space-y-3">
                  {OPERATING_HOURS.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-center justify-between gap-4 pb-2.5 border-b border-[#2D6A4F]/40 last:border-b-0 last:pb-0 text-sm"
                    >
                      <span className="font-semibold text-white">{row.day}</span>
                      <span
                        className={`font-mono text-xs sm:text-sm ${
                          row.open ? 'text-[#E8DFD1]' : 'text-[#E07A2E]'
                        }`}
                      >
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Yard Directory Cards */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {YARD_LOCATIONS.map((yard) => {
              const isSelected = selectedYard === yard.name;
              return (
                <article
                  key={yard.id}
                  className={`flex flex-col justify-between rounded-2xl bg-white border p-6 sm:p-7 transition-all shadow-xs ${
                    isSelected
                      ? 'border-[#C86D2D] ring-2 ring-[#C86D2D]/15'
                      : 'border-[#EAE5DC]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C86D2D]">
                          {yard.region}
                        </span>
                        <h2 className="mt-1 font-display text-2xl font-extrabold text-[#143225]">
                          {yard.name}
                        </h2>
                      </div>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDF1E6] text-[#C86D2D] text-xs font-bold shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Active Yard
                        </span>
                      )}
                    </div>

                    <div className="mt-5 space-y-2.5 text-sm text-[#1C201E]">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#C86D2D] shrink-0 mt-0.5" />
                        <span className="font-medium">{yard.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#C86D2D] shrink-0" />
                        <a
                          href={yard.phoneHref}
                          className="font-mono font-bold text-[#143225] hover:text-[#C86D2D] transition-colors"
                        >
                          {yard.phone}
                        </a>
                      </div>
                    </div>

                    <div className="mt-5 pt-5 border-t border-[#EAE5DC]">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#55605A] mb-2.5">
                        Yard Capabilities
                      </p>
                      <ul className="space-y-1.5">
                        {yard.highlights.map((item) => (
                          <li
                            key={item}
                            className="text-xs sm:text-sm text-[#55605A] flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#EAE5DC] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedYard(yard.name)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#143225] text-white'
                          : 'bg-[#C86D2D] hover:bg-[#B45E23] text-white'
                      }`}
                    >
                      {isSelected ? 'Selected for Orders' : 'Set as My Yard'}
                    </button>

                    <Link
                      to="/shop"
                      onClick={() => setSelectedYard(yard.name)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] hover:bg-[#EAE5DC]/60 text-[#143225] text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#C86D2D]" />
                      <span>Shop Stock</span>
                    </Link>

                    <a
                      href={yard.mapQuery}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#55605A] hover:text-[#143225] ml-auto"
                    >
                      <span>Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Yard Safety Notice */}
      <SafetyNoticeSection />
    </div>
  );
}
