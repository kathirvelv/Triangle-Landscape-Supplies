import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  HERO_COPY,
  OPERATING_HOURS,
  PRODUCTS,
  YARD_LOCATIONS,
} from '../data/siteData';
import HeroGraphic from '../components/HeroGraphic';
import SafetyNoticeSection from '../components/SafetyNoticeSection';

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F7F5F0] bg-topo-grid py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#143225]/8 border border-[#143225]/15 text-[#143225] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C86D2D]" />
                <span>Raleigh • Durham • Garner • Apex</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#143225] tracking-tight leading-[1.1]">
                {HERO_COPY.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#55605A] leading-relaxed max-w-xl">
                {HERO_COPY.subhead}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white font-semibold text-sm sm:text-base shadow-sm transition-all"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>{HERO_COPY.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  to="/calculator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#EAE5DC]/60 text-[#143225] border border-[#D7CFC2] font-semibold text-sm sm:text-base transition-all"
                >
                  <Calculator className="w-4 h-4 text-[#C86D2D] shrink-0" />
                  <span>{HERO_COPY.secondaryCta}</span>
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#EAE5DC]">
                <div>
                  <p className="font-mono font-bold text-lg sm:text-xl text-[#143225]">
                    4 Yards
                  </p>
                  <p className="text-xs text-[#55605A]">Triangle-wide stock</p>
                </div>
                <div>
                  <p className="font-mono font-bold text-lg sm:text-xl text-[#143225]">
                    Bulk & Delivery
                  </p>
                  <p className="text-xs text-[#55605A]">Open bed or dump truck</p>
                </div>
                <div>
                  <p className="font-mono font-bold text-lg sm:text-xl text-[#143225]">
                    Mon–Fri
                  </p>
                  <p className="text-xs text-[#55605A]">7:00 AM – 4:30 PM</p>
                </div>
              </div>
            </div>

            {/* Hero Architectural Visual */}
            <div className="lg:col-span-6">
              <HeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* Retail & Wholesale Split Portal */}
      <section className="py-14 sm:py-16 bg-white border-t border-[#EAE5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C86D2D]">
              Two Dedicated Service Tracks
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#143225] tracking-tight">
              Built for Homeowners & Commercial Crews
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Retail Public Card */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8F5] border border-[#EAE5DC] p-7 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D7CFC2] text-xs font-bold text-[#143225]">
                  <Truck className="w-3.5 h-3.5 text-[#C86D2D]" />
                  <span>Public Retail Pickup & Delivery</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#143225]">
                  Weekend & Residential Projects
                </h3>
                <p className="mt-2.5 text-sm text-[#55605A] leading-relaxed">
                  Pull up in an open pickup truck or trailer for quick Bobcat loading, or schedule local dump delivery right to your driveway.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#1C201E]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                    <span>No minimum yardage for yard pickup</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                    <span>Instant cubic-yard calculator to prevent over-ordering</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                    <span>Display tables inside every main office</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#143225] hover:bg-[#1B4332] text-white text-sm font-semibold transition-colors"
                >
                  <span>Browse Bulk Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/calculator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D7CFC2] bg-white hover:bg-[#EAE5DC]/50 text-[#143225] text-sm font-semibold transition-colors"
                >
                  <span>Open Estimator</span>
                </Link>
              </div>
            </div>

            {/* Commercial Contractor Card */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#143225] text-[#FAF8F5] p-7 sm:p-8 shadow-lg">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold text-[#D4A373]">
                  <Building2 className="w-3.5 h-3.5 text-[#E07A2E]" />
                  <span>Wholesale Contractor Hub</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Licensed Landscapers & Commercial Fleets
                </h3>
                <p className="mt-2.5 text-sm text-[#E8DFD1]/80 leading-relaxed">
                  Streamline your supply logistics with wholesale bulk pricing, prioritised loading, and automated digital invoicing across all four regional yards.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#FAF8F5]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E07A2E] shrink-0" />
                    <span>Wholesale bulk discount tiers on every material</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E07A2E] shrink-0" />
                    <span>Prioritised commercial lane loading</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E07A2E] shrink-0" />
                    <span>Automated digital invoicing & business license verification</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contractor-hub"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white text-sm font-semibold transition-colors"
                >
                  <span>Apply for Wholesale</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contractor-hub#portal"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#2D6A4F] bg-[#1B4332] hover:bg-[#2D6A4F]/60 text-white text-sm font-semibold transition-colors"
                >
                  <span>Contractor Login</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Yard Safety Notice Blueprint */}
      <SafetyNoticeSection />

      {/* Featured Bulk Materials */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C86D2D]">
                Bulk Supply Catalog
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#143225] tracking-tight">
                Popular Mulch, Soil, Stone & Gravel
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#143225] hover:text-[#C86D2D] transition-colors shrink-0"
            >
              <span>View all {PRODUCTS.length} bulk materials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/shop?category=${encodeURIComponent(product.category)}`}
                className="group flex flex-col justify-between rounded-2xl bg-[#FAF8F5] border border-[#EAE5DC] hover:border-[#C86D2D] overflow-hidden transition-all shadow-xs"
              >
                <div>
                  <div
                    className="h-28 w-full relative flex items-end p-4"
                    style={{ backgroundColor: product.swatch }}
                  >
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#143225] text-[11px] font-bold">
                      {product.badge}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#C86D2D]">
                      {product.category}
                    </p>
                    <h3 className="mt-1 font-display font-bold text-base text-[#143225] group-hover:text-[#C86D2D] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#55605A] line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 bg-white border-t border-[#EAE5DC] flex items-center justify-between">
                  <span className="font-mono font-bold text-sm text-[#143225]">
                    ${product.retailPrice}{' '}
                    <span className="text-xs font-normal text-[#55605A]">
                      / {product.unit}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-[#C86D2D] inline-flex items-center gap-1">
                    Shop <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Locations Snapshot */}
      <section className="py-14 sm:py-16 bg-[#F7F5F0] border-t border-[#EAE5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C86D2D]">
                Multi-Location Yard Directory
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#143225] tracking-tight">
                Four Convenient Yards Across the Triangle
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#EAE5DC] text-xs font-semibold text-[#143225]">
              <Clock className="w-4 h-4 text-[#C86D2D]" />
              <span>
                {OPERATING_HOURS[0].day}: {OPERATING_HOURS[0].hours}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {YARD_LOCATIONS.map((yard) => (
              <div
                key={yard.id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-[#EAE5DC] p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-[#143225]">
                      {yard.name}
                    </h3>
                    <MapPin className="w-4 h-4 text-[#C86D2D] shrink-0" />
                  </div>
                  <p className="mt-2 text-xs text-[#55605A] leading-relaxed">
                    {yard.address}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#EAE5DC] flex items-center justify-between gap-2">
                  <a
                    href={yard.phoneHref}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#143225] hover:text-[#C86D2D]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C86D2D]" />
                    <span>{yard.phone}</span>
                  </a>
                  <Link
                    to="/locations"
                    className="text-xs font-semibold text-[#C86D2D] hover:underline"
                  >
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
