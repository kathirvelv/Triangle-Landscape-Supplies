import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Layers,
  Scale,
  ShoppingBag,
} from 'lucide-react';
import { CALCULATOR_COPY, PRODUCTS } from '../data/siteData';
import { useOrder } from '../context/OrderContext';

export default function CalculatorPage() {
  const [materialType, setMaterialType] = useState('Mulch');
  const [lengthFt, setLengthFt] = useState('25');
  const [widthFt, setWidthFt] = useState('12');
  const [depthIn, setDepthIn] = useState('3');
  const [result, setResult] = useState({
    squareFeet: 300,
    exactYards: 2.78,
    recommendedYards: 3,
    estimatedLbs: 2222,
    bagEquivalent: 38,
    materialType: 'Mulch',
  });

  const { addItem, pricingTier } = useOrder();

  const handleMaterialChange = (nextType) => {
    setMaterialType(nextType);
    const meta = CALCULATOR_COPY.materialOptions.find(
      (m) => m.value === nextType
    );
    if (meta) {
      setDepthIn(String(meta.recommendedDepth));
    }
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const l = Math.max(0, parseFloat(lengthFt) || 0);
    const w = Math.max(0, parseFloat(widthFt) || 0);
    const d = Math.max(0, parseFloat(depthIn) || 0);

    const squareFeet = l * w;
    const cubicFeet = squareFeet * (d / 12);
    const exactYards = cubicFeet / 27;
    const recommendedYards = Math.max(1, Math.ceil(exactYards));

    const meta =
      CALCULATOR_COPY.materialOptions.find((m) => m.value === materialType) ||
      CALCULATOR_COPY.materialOptions[0];

    setResult({
      squareFeet: Math.round(squareFeet),
      exactYards: Number(exactYards.toFixed(2)),
      recommendedYards,
      estimatedLbs: Math.round(exactYards * meta.weightPerYardLbs),
      bagEquivalent: Math.round(exactYards * 13.5),
      materialType,
    });
  };

  const matchingProducts = PRODUCTS.filter(
    (p) => p.calculatorType === result.materialType
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#143225] text-[#FAF8F5] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold uppercase tracking-wider text-[#D4A373]">
            <Calculator className="w-3.5 h-3.5 text-[#E07A2E]" />
            Interactive Sizing Tool
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            {CALCULATOR_COPY.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#E8DFD1]/80 max-w-2xl leading-relaxed">
            {CALCULATOR_COPY.subhead}
          </p>
        </div>
      </section>

      {/* Calculator Workspace */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Form Inputs */}
            <form
              onSubmit={handleCalculate}
              className="lg:col-span-6 rounded-2xl bg-white border border-[#EAE5DC] p-6 sm:p-8 shadow-xs space-y-6"
            >
              <div>
                <label
                  htmlFor="calc-material"
                  className="block text-sm font-bold text-[#143225] mb-2"
                >
                  {CALCULATOR_COPY.steps.material}
                </label>
                <select
                  id="calc-material"
                  value={materialType}
                  onChange={(e) => handleMaterialChange(e.target.value)}
                  className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                >
                  {CALCULATOR_COPY.materialOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="calc-length"
                    className="block text-sm font-bold text-[#143225] mb-2"
                  >
                    {CALCULATOR_COPY.steps.length}
                  </label>
                  <input
                    id="calc-length"
                    type="number"
                    min="1"
                    step="0.5"
                    required
                    value={lengthFt}
                    onChange={(e) => setLengthFt(e.target.value)}
                    className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-4 py-3 font-mono text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-width"
                    className="block text-sm font-bold text-[#143225] mb-2"
                  >
                    {CALCULATOR_COPY.steps.width}
                  </label>
                  <input
                    id="calc-width"
                    type="number"
                    min="1"
                    step="0.5"
                    required
                    value={widthFt}
                    onChange={(e) => setWidthFt(e.target.value)}
                    className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-4 py-3 font-mono text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="calc-depth"
                  className="block text-sm font-bold text-[#143225] mb-2"
                >
                  {CALCULATOR_COPY.steps.depth}
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="calc-depth"
                    type="number"
                    min="0.5"
                    max="24"
                    step="0.5"
                    required
                    value={depthIn}
                    onChange={(e) => setDepthIn(e.target.value)}
                    className="sm:w-36 rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-4 py-3 font-mono text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    {[2, 3, 4, 6].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setDepthIn(String(preset))}
                        className={`px-3 py-2 rounded-lg text-xs font-mono font-semibold border cursor-pointer transition-colors ${
                          Number(depthIn) === preset
                            ? 'bg-[#143225] text-white border-[#143225]'
                            : 'bg-white text-[#55605A] border-[#D7CFC2] hover:border-[#143225]'
                        }`}
                      >
                        {preset}" depth
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Calculator className="w-4 h-4" />
                <span>{CALCULATOR_COPY.steps.cta}</span>
              </button>
            </form>

            {/* Right: Live Volume Output */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-[#143225] text-[#FAF8F5] p-6 sm:p-8 shadow-xl">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#2D6A4F]/60">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4A373]">
                      Calculated Estimate
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white">
                      {result.materialType} Requirement
                    </h2>
                  </div>
                  <CheckCircle2 className="w-7 h-7 text-[#E07A2E] shrink-0" />
                </div>

                {/* Big Cubic Yardage Number */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#0D2118]/80 border border-[#2D6A4F]/60 p-5">
                    <p className="text-xs text-[#E8DFD1]/70">Exact Volume</p>
                    <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white">
                      {result.exactYards}{' '}
                      <span className="text-base font-normal text-[#D4A373]">
                        cu yd
                      </span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#1B4332] border border-[#E07A2E]/40 p-5">
                    <p className="text-xs text-[#D4A373] font-semibold">
                      Recommended Bulk Order
                    </p>
                    <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-[#E07A2E]">
                      {result.recommendedYards}{' '}
                      <span className="text-base font-normal text-white">
                        cu yd
                      </span>
                    </p>
                  </div>
                </div>

                {/* Spec Breakdown */}
                <div className="mt-5 grid grid-cols-3 gap-3 pt-5 border-t border-[#2D6A4F]/60 text-center sm:text-left">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#E8DFD1]/60 flex items-center justify-center sm:justify-start gap-1">
                      <Layers className="w-3.5 h-3.5 text-[#D4A373]" />
                      Area
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-white">
                      {result.squareFeet.toLocaleString()} sq ft
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#E8DFD1]/60 flex items-center justify-center sm:justify-start gap-1">
                      <Scale className="w-3.5 h-3.5 text-[#D4A373]" />
                      Est. Weight
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-white">
                      ~{result.estimatedLbs.toLocaleString()} lbs
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#E8DFD1]/60">
                      Bag Equivalent
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-white">
                      ~{result.bagEquivalent} bags
                    </p>
                  </div>
                </div>
              </div>

              {/* Matching Bulk Materials to Add Directly */}
              <div className="rounded-2xl bg-white border border-[#EAE5DC] p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-display font-bold text-base text-[#143225]">
                    Matching {result.materialType} in Stock
                  </h3>
                  <Link
                    to="/shop"
                    className="text-xs font-semibold text-[#C86D2D] inline-flex items-center gap-1 hover:underline"
                  >
                    All materials <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {matchingProducts.map((product) => {
                    const price =
                      pricingTier === 'wholesale'
                        ? product.wholesalePrice
                        : product.retailPrice;
                    return (
                      <div
                        key={product.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE5DC]"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="w-10 h-10 rounded-lg shrink-0 border border-black/10"
                            style={{ backgroundColor: product.swatch }}
                          />
                          <div>
                            <p className="font-semibold text-sm text-[#143225]">
                              {product.name}
                            </p>
                            <p className="text-xs font-mono text-[#55605A]">
                              ${price}/yd × {result.recommendedYards} yd ={' '}
                              <strong className="text-[#143225]">
                                ${(price * result.recommendedYards).toLocaleString()}
                              </strong>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => addItem(product, result.recommendedYards)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#C86D2D] hover:bg-[#B45E23] text-white text-xs font-semibold cursor-pointer shrink-0 transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add {result.recommendedYards} Cu Yd</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
