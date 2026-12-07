import React, { useState } from 'react';
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileText,
  Lock,
  Phone,
  Truck,
  Zap,
} from 'lucide-react';
import { CONTRACTOR_COPY, YARD_LOCATIONS } from '../data/siteData';
import { useOrder } from '../context/OrderContext';

const BENEFIT_ICONS = [BadgeCheck, Zap, FileText];

export default function ContractorHubPage() {
  const { pricingTier, setPricingTier } = useOrder();

  const [appForm, setAppForm] = useState({
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    licenseOrTaxId: '',
    preferredYard: YARD_LOCATIONS[0].name,
    notes: '',
  });
  const [appSubmitted, setAppSubmitted] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginCode, setLoginCode] = useState('');
  const [loggedInCompany, setLoggedInCompany] = useState(null);

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    setAppSubmitted(true);
  };

  const handlePortalLogin = (e) => {
    e.preventDefault();
    setPricingTier('wholesale');
    setLoggedInCompany(loginEmail || 'Verified Commercial Partner');
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#143225] text-[#FAF8F5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold uppercase tracking-wider text-[#D4A373]">
              <Building2 className="w-3.5 h-3.5 text-[#E07A2E]" />
              Contractor Wholesale Hub
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {CONTRACTOR_COPY.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#E8DFD1]/85 leading-relaxed">
              {CONTRACTOR_COPY.subhead}
            </p>
          </div>

          {/* 3 Benefits Row */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTRACTOR_COPY.benefits.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index] || BadgeCheck;
              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-[#0D2118]/80 border border-[#2D6A4F]/60 p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-[#E07A2E] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-white">
                    {benefit.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#E8DFD1]/75 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form & Portal Login Split */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Wholesale Application Form */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#EAE5DC] p-6 sm:p-8 shadow-xs">
              <h2 className="font-display text-2xl font-extrabold text-[#143225]">
                Apply for the Wholesale Buyers List
              </h2>
              <p className="mt-2.5 text-sm text-[#55605A] leading-relaxed">
                {CONTRACTOR_COPY.applicationText}
              </p>

              {appSubmitted ? (
                <div className="mt-6 rounded-2xl bg-[#143225] text-[#FAF8F5] p-6 sm:p-8 space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#E07A2E]" />
                  <h3 className="font-display font-bold text-xl">
                    Wholesale Application Received
                  </h3>
                  <p className="text-sm text-[#E8DFD1]/85 leading-relaxed">
                    Thank you, <strong>{appForm.companyName}</strong>. Our{' '}
                    <strong>{appForm.preferredYard}</strong> coordinator will verify your business license / tax ID ({appForm.licenseOrTaxId}) and activate your wholesale pricing tier within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setAppSubmitted(false)}
                    className="mt-2 px-4 py-2 rounded-lg bg-[#C86D2D] text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleApplicationSubmit}
                  className="mt-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="company-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                      >
                        Company / Business Name *
                      </label>
                      <input
                        id="company-name"
                        type="text"
                        required
                        value={appForm.companyName}
                        onChange={(e) =>
                          setAppForm({ ...appForm, companyName: e.target.value })
                        }
                        placeholder="Oak & Stone Landscaping LLC"
                        className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                      >
                        Primary Contact Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={appForm.contactName}
                        onChange={(e) =>
                          setAppForm({ ...appForm, contactName: e.target.value })
                        }
                        placeholder="Jordan Hayes"
                        className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                      >
                        Business Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={appForm.phone}
                        onChange={(e) =>
                          setAppForm({ ...appForm, phone: e.target.value })
                        }
                        placeholder="(919) 555-0148"
                        className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                      >
                        Billing / Dispatch Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={appForm.email}
                        onChange={(e) =>
                          setAppForm({ ...appForm, email: e.target.value })
                        }
                        placeholder="billing@company.com"
                        className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="tax-id"
                        className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                      >
                        NC Business License / Tax ID *
                      </label>
                      <input
                        id="tax-id"
                        type="text"
                        required
                        value={appForm.licenseOrTaxId}
                        onChange={(e) =>
                          setAppForm({
                            ...appForm,
                            licenseOrTaxId: e.target.value,
                          })
                        }
                        placeholder="NC-XX-XXXXXXX"
                        className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 font-mono text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-yard"
                        className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                      >
                        Primary Service Yard
                      </label>
                      <select
                        id="home-yard"
                        value={appForm.preferredYard}
                        onChange={(e) =>
                          setAppForm({
                            ...appForm,
                            preferredYard: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                      >
                        {YARD_LOCATIONS.map((yard) => (
                          <option key={yard.id} value={yard.name}>
                            {yard.name} ({yard.phone})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="fleet-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-[#143225] mb-1.5"
                    >
                      Estimated Monthly Yardage / Fleet Details
                    </label>
                    <textarea
                      id="fleet-notes"
                      rows={3}
                      value={appForm.notes}
                      onChange={(e) =>
                        setAppForm({ ...appForm, notes: e.target.value })
                      }
                      placeholder="e.g., 2 dump trailers, 40+ cu yds mulch & #57 stone weekly"
                      className="w-full rounded-xl border border-[#D7CFC2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#143225] focus:outline-none focus:border-[#C86D2D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    Submit Wholesale Application
                  </button>
                </form>
              )}
            </div>

            {/* Right: Contractor Portal Login & Yard Coordinators */}
            <div className="lg:col-span-5 space-y-6" id="portal">
              <div className="rounded-2xl bg-[#143225] text-[#FAF8F5] p-6 sm:p-8 shadow-lg">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#1B4332] flex items-center justify-center text-[#E07A2E]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg text-white">
                      Contractor Portal Login
                    </h2>
                    <p className="text-xs text-[#D4A373]">
                      Unlock wholesale pricing across the site
                    </p>
                  </div>
                </div>

                {loggedInCompany || pricingTier === 'wholesale' ? (
                  <div className="rounded-xl bg-[#0D2118] border border-[#2D6A4F] p-5 space-y-3">
                    <div className="flex items-center gap-2 text-[#E07A2E] text-sm font-bold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Wholesale Pricing Active</span>
                    </div>
                    <p className="text-xs text-[#E8DFD1]/80 leading-relaxed">
                      Signed in as <strong>{loggedInCompany || 'Wholesale Contractor'}</strong>. Shop Bulk Materials and Load List now display commercial wholesale rates.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPricingTier('retail');
                        setLoggedInCompany(null);
                      }}
                      className="px-4 py-2 rounded-lg border border-[#2D6A4F] text-xs font-semibold text-white hover:bg-[#1B4332] cursor-pointer"
                    >
                      Switch Back to Retail View
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePortalLogin} className="space-y-4">
                    <div>
                      <label
                        htmlFor="portal-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#D4A373] mb-1.5"
                      >
                        Contractor Account Email or ID
                      </label>
                      <input
                        id="portal-email"
                        type="text"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="dispatch@partnerlandscape.com"
                        className="w-full rounded-xl border border-[#2D6A4F] bg-[#0D2118] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#E07A2E]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="portal-pin"
                        className="block text-xs font-bold uppercase tracking-wider text-[#D4A373] mb-1.5"
                      >
                        Account PIN / Password
                      </label>
                      <input
                        id="portal-pin"
                        type="password"
                        required
                        value={loginCode}
                        onChange={(e) => setLoginCode(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-[#2D6A4F] bg-[#0D2118] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#E07A2E]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#C86D2D] hover:bg-[#B45E23] text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Sign In & Activate Wholesale Rates
                    </button>
                  </form>
                )}
              </div>

              {/* Direct Yard Coordinator Phone Card */}
              <div className="rounded-2xl bg-white border border-[#EAE5DC] p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C86D2D] mb-3">
                  <Truck className="w-4 h-4" />
                  <span>Direct Yard Coordinators</span>
                </div>
                <p className="text-xs text-[#55605A] mb-4">
                  Prefer to apply or schedule commercial loads by phone? Reach your closest Triangle yard directly:
                </p>
                <div className="space-y-2.5">
                  {YARD_LOCATIONS.map((yard) => (
                    <a
                      key={yard.id}
                      href={yard.phoneHref}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] hover:bg-[#EAE5DC]/60 border border-[#EAE5DC] transition-colors"
                    >
                      <span className="text-sm font-bold text-[#143225]">
                        {yard.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#C86D2D]">
                        <Phone className="w-3.5 h-3.5" />
                        {yard.phone}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
