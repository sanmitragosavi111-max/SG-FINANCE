import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  ASSETS,
  FAQ_ITEMS,
  LEGACY_DEFAULT_HERO_HEADLINE,
  LEGACY_DEFAULT_HERO_SUBTITLE,
  PROCESS_STEPS,
  REDESIGN_HERO_HEADLINE,
  REDESIGN_HERO_SUBTITLE,
  WHY_CHOOSE_PILLARS,
} from '../config/defaults';
import { LENDING_PRODUCTS } from '../config/lendingProducts';
import { getTelHref, OFFICIAL_CONTACT } from '../config/contact';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { SiteImage } from '../components/SiteImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppUrl } from '../utils/validation';

const TRUST_ELEMENTS = [
  {
    index: '01',
    title: 'Professional Asset Evaluation',
    body: 'Every eligible asset is assessed transparently using an evaluation method suited to its category—in-person purity and weight checks for gold and silver, title and site review for property, and inspection with RC verification for vehicles.',
  },
  {
    index: '02',
    title: 'Careful Handling of Pledged Assets',
    body: 'Pledged gold and silver items are catalogued accurately against written receipts, while property deeds and vehicle documents are tracked systematically under documented office procedures.',
  },
  {
    index: '03',
    title: 'Proper Documentation',
    body: 'Every facility is governed by signed written documentation appropriate to the security type: pledge agreements for precious metals, mortgage charges for property, and hypothecation agreements for vehicles.',
  },
  {
    index: '04',
    title: 'Clear Repayment Information',
    body: 'Repayment schedules, applicable conditions, closure steps, and asset release procedures are explained plainly in writing before you decide to execute an agreement.',
  },
  {
    index: '05',
    title: 'Customer Confidentiality',
    body: 'Personal details, financial enquiries, and collateral discussions are maintained strictly on a confidential basis with controlled, authorized staff access.',
  },
];

export function HomePage() {
  const { settings } = useSite();
  const telHref = getTelHref(settings.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber || OFFICIAL_CONTACT.whatsappNumber,
    settings.whatsappPrefillMessage
  );

  // Use the redesign hero copy when Firestore still holds the legacy default placeholder
  const heroHeadline =
    !settings.heroHeadline?.trim() ||
    settings.heroHeadline.trim() === LEGACY_DEFAULT_HERO_HEADLINE
      ? REDESIGN_HERO_HEADLINE
      : settings.heroHeadline;

  const heroSubtitle =
    !settings.heroSubtitle?.trim() ||
    settings.heroSubtitle.trim() === LEGACY_DEFAULT_HERO_SUBTITLE
      ? REDESIGN_HERO_SUBTITLE
      : settings.heroSubtitle;

  return (
    <>
      <SeoHead
        title="SG FINANCE | Secured Lending & Asset-Backed Finance in Pune, Maharashtra"
        description="Unlock the value of your assets with SG FINANCE in Pune, Maharashtra. Secured loans backed by eligible gold, silver, property, and vehicle security through a transparent process."
        path="/"
      />

      {/* 1. Editorial Split Hero — Midnight Navy & Warm Ivory Architectural Balance */}
      <section className="bg-[#F7F5F0] border-b border-[#E5DFD3] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6 sm:space-y-7">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#B99752]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] sm:text-xs uppercase tracking-[0.12em] text-[#747C86]">
                  Pune, Maharashtra
                </p>
              </div>

              <h1 className="font-display text-[2.65rem] sm:text-[3.5rem] lg:text-[4rem] leading-[1.06] tracking-[-0.012em] text-[#0B1628]">
                {heroHeadline}
              </h1>

              <p className="text-base sm:text-[1.1rem] text-[#4B5563] leading-[1.72] max-w-xl">
                {heroSubtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#loan-options"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#0B1628] text-white hover:bg-[#101F35] transition-colors duration-150 whitespace-nowrap"
                >
                  Explore Loan Options
                  <ArrowRight className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#0B1628] bg-white border border-[#0B1628]/20 hover:border-[#B99752] transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#B99752]" aria-hidden="true" />
                  Speak With Our Team
                </a>
              </div>

              {/* Subtle Editorial Promise & Direct Contact Line */}
              <div className="pt-7 mt-4 border-t border-[#E5DFD3] grid grid-cols-1 sm:grid-cols-12 gap-5 items-baseline">
                <div className="sm:col-span-7">
                  <p className="text-sm font-medium text-[#202A36] leading-relaxed">
                    Unlock the value of your assets. Access finance with confidence.
                  </p>
                </div>
                <div className="sm:col-span-5 sm:text-right">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#747C86]">
                    Direct Desk
                  </p>
                  <a
                    href={telHref}
                    className="mt-0.5 inline-block text-sm font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors tabular-nums"
                  >
                    {settings.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Architectural Photography Frame */}
            <div className="lg:col-span-6">
              <div className="relative lg:pl-8">
                <div
                  className="hidden sm:block absolute -bottom-4 left-3 right-5 top-6 border border-[#B99752]/30 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative bg-[#0B1628] overflow-hidden aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/4.15]">
                  <SiteImage
                    src={ASSETS.heroEditorial}
                    alt="Fine gold bullion bars and heirloom Indian gold bangles on dark slate stone in warm daylight"
                    eager
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#747C86]">
                  <span className="font-medium text-[#202A36]">SG FINANCE</span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em]">
                    Secured Lending · Pune
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asset-Backed Lending Section — "Finance Against What You Own." */}
      <section id="loan-options" className="py-20 sm:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 sm:mb-16">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-[#B99752]" aria-hidden="true" />
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
                    Asset-Backed Lending
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-[2.9rem] text-[#0B1628] leading-[1.12]">
                  Finance Against What You Own.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.9375rem] text-[#4B5563] leading-[1.75]">
                  Structured secured lending across eligible gold, silver, property, and vehicle collateral—plus other eligible secured facilities where offered. Each category follows a clearly documented security process suited to that asset.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-14">
            {LENDING_PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.05}>
                <article className="group flex flex-col h-full border-b border-[#E5DFD3] pb-8">
                  <Link
                    to={product.route}
                    className="block overflow-hidden bg-[#101F35] aspect-[4/3] mb-6"
                  >
                    <SiteImage
                      src={product.imagePath}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#B99752] tabular-nums">
                      {product.index} · {product.securityMechanismLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.95rem] text-[#0B1628] leading-snug mb-3">
                    <Link
                      to={product.route}
                      className="hover:text-[#B99752] transition-colors"
                    >
                      {product.title}
                    </Link>
                  </h3>

                  <p className="text-[0.9375rem] text-[#4B5563] leading-[1.7] mb-4">
                    {product.cardSummary}
                  </p>

                  <p className="text-xs text-[#747C86] leading-relaxed mb-6 flex-1">
                    <span className="font-semibold text-[#202A36]">Eligibility overview: </span>
                    {product.eligibilityOverview}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <Link
                      to={product.route}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors whitespace-nowrap"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/enquire?asset=${product.assetCategory}`}
                      className="text-xs font-medium text-[#747C86] hover:text-[#0B1628] underline underline-offset-4 decoration-[#E5DFD3] hover:decoration-[#B99752] transition-colors whitespace-nowrap"
                    >
                      Request an Enquiry
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#747C86]">
            <p className="max-w-3xl leading-relaxed">
              Physical asset pledging applies to gold and silver items. Property-backed finance involves legal mortgage / title security charges, and vehicle-backed finance involves hypothecation documentation. No indicative rates, LTV ratios, or approval guarantees are published online.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors whitespace-nowrap shrink-0"
            >
              Compare All Loan Options
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. How It Works — Horizontal Desktop Timeline / Vertical Mobile Timeline */}
      <section className="py-20 sm:py-28 bg-[#F7F5F0] border-t border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-2xl space-y-3.5">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-[#B99752]" aria-hidden="true" />
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
                    How It Works
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-[2.75rem] text-[#0B1628] leading-[1.12]">
                  A clear, four-stage lending process.
                </h2>
              </div>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors whitespace-nowrap"
              >
                Read detailed process
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="relative">
            {/* Desktop horizontal hairline rail */}
            <div
              className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#D8D0C0]"
              aria-hidden="true"
            />
            {/* Mobile vertical hairline rail */}
            <div
              className="lg:hidden absolute top-6 bottom-6 left-6 w-px bg-[#D8D0C0]"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.06}>
                  <li className="relative flex lg:flex-col items-start gap-5 lg:gap-6">
                    <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 shrink-0 bg-[#0B1628] text-[#D4BC85] font-mono text-xs font-medium tabular-nums">
                      {step.number}
                    </span>
                    <div className="space-y-2.5 pt-1 lg:pt-0">
                      <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#747C86]">
                        {step.number} — {step.title}
                      </p>
                      <h3 className="font-display text-2xl text-[#0B1628] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-[1.72]">
                        {step.summary}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. Why SG FINANCE — 6 Institutional Pillars on Midnight Navy */}
      <section className="py-20 sm:py-28 bg-[#0B1628] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-[#D4BC85]" aria-hidden="true" />
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#D4BC85]">
                    Why SG FINANCE
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-[2.75rem] text-white leading-[1.12]">
                  Structured discipline for asset-backed borrowing.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.9375rem] text-slate-300 leading-[1.75]">
                  We focus strictly on secured lending—not banking products, mutual funds, stockbroking, investment advisory, or insurance—so every consultation stays clear and purposeful.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-12 gap-y-12">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.04}>
                <div className="border-t border-white/15 pt-7 space-y-3">
                  <span className="font-mono text-xs text-[#D4BC85] tabular-nums block">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-2xl text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300/90 leading-[1.75]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trust Section — "Finance Built Around Trust and Transparency." */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#B99752]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
                  Governance &amp; Care
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.65rem] text-[#0B1628] leading-[1.13]">
                Finance Built Around Trust and Transparency.
              </h2>
              <p className="text-[0.9375rem] text-[#4B5563] leading-[1.75]">
                Every customer deserves clear documentation, careful handling of pledged assets and ownership records, and straightforward answers before signing any agreement.
              </p>
              <div className="overflow-hidden border border-[#E5DFD3] aspect-[4/3] bg-[#F7F5F0]">
                <SiteImage
                  src={ASSETS.servicesEvaluation}
                  alt="Organized consultation desk displaying appraisal tray and documentation folio"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#747C86] leading-relaxed">
                All facilities are subject to formal evaluation, written documentation, internal approval, and applicable laws in Maharashtra, India. SG FINANCE does not claim unverified insurance coverage, vault certifications, or government approvals.
              </p>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-[#E5DFD3] border-t border-b border-[#E5DFD3]">
              {TRUST_ELEMENTS.map((item, idx) => (
                <Reveal key={item.index} delay={idx * 0.04}>
                  <div className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                    <span className="sm:col-span-2 font-mono text-xs text-[#B99752] tabular-nums pt-1">
                      {item.index}
                    </span>
                    <div className="sm:col-span-10 space-y-2">
                      <h3 className="font-display text-2xl text-[#0B1628] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[0.9375rem] text-[#4B5563] leading-[1.75]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Asset-Focused Smart Enquiry Experience */}
      <section className="py-20 sm:py-28 bg-[#F7F5F0] border-t border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#B99752]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
                  Asset-Focused Enquiry
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.45rem] text-[#0B1628] leading-[1.14]">
                Tell us which asset you wish to discuss.
              </h2>
              <p className="text-[0.9375rem] text-[#4B5563] leading-[1.75]">
                Select Gold, Silver, Property, Vehicle, or Other to reveal tailored fields. Do not share Aadhaar, PAN, bank account numbers, or document uploads here—only basic details are needed for an initial callback.
              </p>

              <div className="pt-4 border-t border-[#DFD8CA] space-y-3 text-sm text-[#202A36]">
                <p>
                  <span className="text-[#747C86]">Direct Desk: </span>
                  <a
                    href={telHref}
                    className="font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors tabular-nums"
                  >
                    {settings.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-[#747C86]">Email: </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors break-all"
                  >
                    {settings.email}
                  </a>
                </p>
                <p className="text-xs text-[#747C86]">
                  Pune, Maharashtra · Working hours by appointment
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <EnquiryForm source="website_home" compact />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#B99752]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
                  FAQ
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.4rem] text-[#0B1628] leading-[1.15]">
                Clear answers before you enquire.
              </h2>
              <p className="text-sm text-[#4B5563] leading-[1.75]">
                Straightforward explanations covering collateral types, pledge versus mortgage and hypothecation, documentation, and verification in Pune.
              </p>
              <div className="pt-2">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors whitespace-nowrap"
                >
                  View all questions
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS.slice(0, 5)} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final CTA Band */}
      <section className="py-20 sm:py-24 bg-[#0B1628] text-white border-t border-[#B99752]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#D4BC85]">
              SG FINANCE · Pune, Maharashtra
            </p>
            <h2 className="font-display text-3xl sm:text-[3rem] text-white leading-[1.1]">
              Let&apos;s Explore Your Financing Options.
            </h2>
            <p className="text-base text-slate-300 leading-[1.75] max-w-2xl">
              Speak confidentially with our team about gold, silver, property, or vehicle-backed secured lending. An initial consultation carries zero obligation.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/enquire"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#B99752] text-[#0B1628] hover:bg-[#D4BC85] transition-colors whitespace-nowrap"
              >
                Request an Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-[#D4BC85] hover:text-[#D4BC85] transition-colors whitespace-nowrap"
              >
                Contact SG FINANCE
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-[#D4BC85] hover:text-[#D4BC85] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
