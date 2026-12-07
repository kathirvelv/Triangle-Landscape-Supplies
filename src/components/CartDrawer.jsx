import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { YARD_LOCATIONS } from '../data/siteData';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    selectedYard,
    setSelectedYard,
    pricingTier,
    setPricingTier,
    updateYards,
    removeItem,
    clearOrder,
    totalYards,
    estimatedSubtotal,
  } = useOrder();

  const [fulfillment, setFulfillment] = useState('pickup'); // 'pickup' | 'delivery'
  const [submitted, setSubmitted] = useState(false);

  if (!isDrawerOpen) return null;

  const activeYardObj =
    YARD_LOCATIONS.find((y) => y.name === selectedYard) || YARD_LOCATIONS[0];

  const handleReserve = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0D2118]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Bulk Material Load List"
    >
      <div className="w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-[#D7CFC2]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#143225] text-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E07A2E]" />
            <div>
              <h2 className="font-display font-bold text-base leading-tight">
                Bulk Load & Delivery List
              </h2>
              <p className="text-xs text-[#D4A373]">
                {totalYards} Cubic {totalYards === 1 ? 'Yard' : 'Yards'} Total
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setIsDrawerOpen(false);
            }}
            className="p-1.5 rounded-lg text-[#E8DFD1] hover:bg-[#1B4332] cursor-pointer"
            aria-label="Close Load List"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Pricing Tier Switcher */}
          <div className="p-1 rounded-xl bg-[#EAE5DC] grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setPricingTier('retail')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                pricingTier === 'retail'
                  ? 'bg-white text-[#143225] shadow-xs'
                  : 'text-[#55605A] hover:text-[#143225]'
              }`}
            >
              Retail Public Pricing
            </button>
            <button
              type="button"
              onClick={() => setPricingTier('wholesale')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                pricingTier === 'wholesale'
                  ? 'bg-[#143225] text-white shadow-xs'
                  : 'text-[#55605A] hover:text-[#143225]'
              }`}
            >
              Contractor Wholesale
            </button>
          </div>

          {/* Yard & Fulfillment Selection */}
          <div className="bg-white rounded-xl border border-[#EAE5DC] p-4 space-y-3">
            <div>
              <label
                htmlFor="drawer-yard"
                className="block text-xs font-bold uppercase tracking-wider text-[#55605A] mb-1.5"
              >
                Dispatch / Pickup Yard
              </label>
              <div className="relative">
                <select
                  id="drawer-yard"
                  value={selectedYard}
                  onChange={(e) => setSelectedYard(e.target.value)}
                  className="w-full rounded-lg border border-[#D7CFC2] bg-[#FAF8F5] px-3 py-2 text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                >
                  {YARD_LOCATIONS.map((yard) => (
                    <option key={yard.id} value={yard.name}>
                      {yard.name} ({yard.phone})
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-[#55605A] mt-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C86D2D] shrink-0" />
                <span>{activeYardObj.address}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  fulfillment === 'pickup'
                    ? 'border-[#143225] bg-[#143225]/5 text-[#143225]'
                    : 'border-[#EAE5DC] text-[#55605A]'
                }`}
              >
                <span>Open Truck Pickup</span>
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  fulfillment === 'delivery'
                    ? 'border-[#143225] bg-[#143225]/5 text-[#143225]'
                    : 'border-[#EAE5DC] text-[#55605A]'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Local Delivery</span>
              </button>
            </div>
          </div>

          {/* Items or Confirmation */}
          {submitted ? (
            <div className="rounded-2xl bg-[#143225] text-[#FAF8F5] p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#E07A2E] mx-auto" />
              <h3 className="font-display font-bold text-lg">
                Load Request Prepared!
              </h3>
              <p className="text-xs text-[#E8DFD1]/85 leading-relaxed">
                Your {totalYards} cu yd estimate for{' '}
                <strong className="text-white">{selectedYard}</strong> (
                {fulfillment === 'pickup' ? 'Open Truck Pickup' : 'Local Delivery'}
                ) is ready. Call{' '}
                <a
                  href={activeYardObj.phoneHref}
                  className="text-[#E07A2E] underline font-mono font-semibold"
                >
                  {activeYardObj.phone}
                </a>{' '}
                or check into the main office to finalize scheduling.
              </p>
              <button
                type="button"
                onClick={() => {
                  clearOrder();
                  setSubmitted(false);
                  setIsDrawerOpen(false);
                }}
                className="mt-2 px-4 py-2 rounded-lg bg-[#C86D2D] text-white text-xs font-semibold cursor-pointer"
              >
                Done & Clear List
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-10 px-4 bg-white rounded-2xl border border-dashed border-[#D7CFC2]">
              <ShoppingBag className="w-8 h-8 text-[#D7CFC2] mx-auto mb-3" />
              <p className="font-display font-bold text-[#143225]">
                Your load list is empty
              </p>
              <p className="text-xs text-[#55605A] mt-1 mb-4">
                Browse bulk mulch, stone, soil, and gravel or use the Volume Estimator.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <Link
                  to="/shop"
                  onClick={() => setIsDrawerOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#143225] text-white text-xs font-semibold"
                >
                  Shop Materials
                </Link>
                <Link
                  to="/calculator"
                  onClick={() => setIsDrawerOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#D7CFC2] text-[#143225] text-xs font-semibold"
                >
                  Volume Estimator
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const unitPrice =
                  pricingTier === 'wholesale'
                    ? item.wholesalePrice
                    : item.retailPrice;
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-[#EAE5DC] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-lg shrink-0 border border-black/10"
                        style={{ backgroundColor: item.swatch }}
                      />
                      <div className="min-w-0">
                        <h4 className="font-semibold text-sm text-[#143225] truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs font-mono text-[#55605A]">
                          ${unitPrice}/cu yd • ${(unitPrice * item.yards).toFixed(0)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateYards(item.id, item.yards - 1)}
                        className="w-7 h-7 rounded-md border border-[#EAE5DC] flex items-center justify-center hover:bg-[#FAF8F5] cursor-pointer"
                        aria-label="Decrease cubic yards"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-bold">
                        {item.yards}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateYards(item.id, item.yards + 1)}
                        className="w-7 h-7 rounded-md border border-[#EAE5DC] flex items-center justify-center hover:bg-[#FAF8F5] cursor-pointer"
                        aria-label="Increase cubic yards"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="w-7 h-7 rounded-md text-[#55605A] hover:text-red-600 flex items-center justify-center cursor-pointer ml-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !submitted && (
          <form
            onSubmit={handleReserve}
            className="p-6 bg-white border-t border-[#EAE5DC] space-y-3"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#55605A]">
                Material Estimate ({pricingTier})
              </span>
              <span className="font-mono font-bold text-lg text-[#143225]">
                ${estimatedSubtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-[11px] text-[#55605A]">
              Note: We safely load open trucks and trailers using Bobcat loaders. Enclosed SUVs and car trunks cannot be loaded.
            </p>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Reserve Load at {selectedYard}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
