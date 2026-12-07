import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calculator,
  Check,
  Filter,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  MATERIAL_CATEGORIES,
  PRODUCTS,
  YARD_LOCATIONS,
} from '../data/siteData';
import { useOrder } from '../context/OrderContext';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All Materials';
  const [activeCategory, setActiveCategory] = useState(
    MATERIAL_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : 'All Materials'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState({});

  const {
    addItem,
    selectedYard,
    setSelectedYard,
    pricingTier,
    setPricingTier,
  } = useOrder();

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All Materials') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'All Materials' ||
        product.category === activeCategory;
      const matchesQuery =
        !searchQuery.trim() ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesYard = product.yardsAvailable.includes(selectedYard);
      return matchesCat && matchesQuery && matchesYard;
    });
  }, [activeCategory, searchQuery, selectedYard]);

  const getQty = (id) => quantities[id] || 2;
  const setQty = (id, next) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, next) }));

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#143225] text-[#FAF8F5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold uppercase tracking-wider text-[#D4A373]">
                <ShoppingBag className="w-3.5 h-3.5 text-[#E07A2E]" />
                Bulk Materials Portal
              </span>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Shop Bulk Landscape Materials
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#E8DFD1]/80 max-w-2xl">
                Premium mulch, topsoil, decorative stone, sand, and structural gravel priced per cubic yard for pickup or local delivery.
              </p>
            </div>

            <Link
              to="/calculator"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] border border-[#2D6A4F] text-sm font-semibold text-[#FAF8F5] transition-colors shrink-0 self-start lg:self-auto"
            >
              <Calculator className="w-4 h-4 text-[#E07A2E]" />
              <span>Need help sizing? Open Calculator</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Controls Toolbar */}
      <section className="sticky top-[108px] z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE5DC] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {MATERIAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#143225] text-white shadow-xs'
                      : 'bg-white border border-[#EAE5DC] text-[#55605A] hover:text-[#143225] hover:border-[#D7CFC2]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Right Controls: Search + Yard + Pricing Tier */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:flex-none sm:w-52">
                <Search className="w-4 h-4 text-[#55605A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mulch, stone..."
                  aria-label="Search bulk materials"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#D7CFC2] bg-white text-xs sm:text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                />
              </div>

              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-[#C86D2D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedYard}
                  onChange={(e) => setSelectedYard(e.target.value)}
                  aria-label="Filter by supply yard"
                  className="pl-8 pr-7 py-2 rounded-lg border border-[#D7CFC2] bg-white text-xs sm:text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                >
                  {YARD_LOCATIONS.map((y) => (
                    <option key={y.id} value={y.name}>
                      {y.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="inline-flex rounded-lg bg-[#EAE5DC] p-0.5">
                <button
                  type="button"
                  onClick={() => setPricingTier('retail')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    pricingTier === 'retail'
                      ? 'bg-white text-[#143225] shadow-xs'
                      : 'text-[#55605A]'
                  }`}
                >
                  Retail
                </button>
                <button
                  type="button"
                  onClick={() => setPricingTier('wholesale')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    pricingTier === 'wholesale'
                      ? 'bg-[#143225] text-white shadow-xs'
                      : 'text-[#55605A]'
                  }`}
                >
                  Wholesale
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-10 sm:py-12 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 text-xs sm:text-sm text-[#55605A]">
            <p className="inline-flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-[#C86D2D]" />
              <span>
                Showing <strong className="text-[#143225]">{filteredProducts.length}</strong> materials stocked at{' '}
                <strong className="text-[#143225]">{selectedYard}</strong>
              </span>
            </p>
            <span className="font-mono text-xs">
              Showing {pricingTier === 'wholesale' ? 'Contractor Wholesale' : 'Public Retail'} rates
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#EAE5DC] p-12 text-center">
              <p className="font-display font-bold text-lg text-[#143225]">
                No matching materials found
              </p>
              <p className="text-sm text-[#55605A] mt-1 mb-4">
                Try clearing your search or switching back to All Materials.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All Materials');
                }}
                className="px-4 py-2 rounded-lg bg-[#143225] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const qty = getQty(product.id);
                const activePrice =
                  pricingTier === 'wholesale'
                    ? product.wholesalePrice
                    : product.retailPrice;

                return (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-2xl bg-white border border-[#EAE5DC] overflow-hidden shadow-xs hover:border-[#D7CFC2] transition-all"
                  >
                    <div>
                      {/* Swatch Texture Header */}
                      <div
                        className="h-32 w-full relative p-4 flex flex-col justify-between"
                        style={{ backgroundColor: product.swatch }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#143225] text-[11px] font-bold">
                            {product.badge}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#0D2118]/75 text-[#FAF8F5] text-[11px] font-mono">
                            {product.category}
                          </span>
                        </div>
                        <div className="text-[11px] font-medium text-white/90 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-md self-start">
                          Coverage: {product.coverage}
                        </div>
                      </div>

                      {/* Details */}
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-3">
                          <h2 className="font-display font-bold text-lg text-[#143225] leading-snug">
                            {product.name}
                          </h2>
                          <div className="text-right shrink-0">
                            <p className="font-mono font-bold text-xl text-[#143225]">
                              ${activePrice}
                            </p>
                            <p className="text-[11px] text-[#55605A]">
                              per {product.unit}
                            </p>
                          </div>
                        </div>

                        {pricingTier === 'wholesale' && (
                          <p className="mt-1 text-xs font-mono text-[#2D6A4F] font-semibold inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            Save ${product.retailPrice - product.wholesalePrice}/yd vs retail
                          </p>
                        )}

                        <p className="mt-3 text-sm text-[#55605A] leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#EAE5DC] flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-lg border border-[#D7CFC2] bg-white">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty - 1)}
                          className="w-8 h-9 flex items-center justify-center text-[#143225] hover:bg-[#FAF8F5] cursor-pointer"
                          aria-label={`Decrease ${product.name} cubic yards`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center font-mono text-xs font-bold text-[#143225]">
                          {qty} yd
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty + 1)}
                          className="w-8 h-9 flex items-center justify-center text-[#143225] hover:bg-[#FAF8F5] cursor-pointer"
                          aria-label={`Increase ${product.name} cubic yards`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => addItem(product, qty)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center"
                      >
                        Add to Load List
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
