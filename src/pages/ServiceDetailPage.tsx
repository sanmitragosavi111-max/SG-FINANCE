import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { LENDING_PRODUCTS, getLendingProductBySlug } from '../config/lendingProducts';
import type { LendingProductSlug } from '../config/lendingProducts';
import { getTelHref, OFFICIAL_CONTACT } from '../config/contact';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { SiteImage } from '../components/SiteImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppUrl } from '../utils/validation';

interface ServiceDetailPageProps {
  slug: LendingProductSlug;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const { settings } = useSite();
  const product = getLendingProductBySlug(slug);

  if (!product) {
    return null;
  }

  const relatedProducts = LENDING_PRODUCTS.filter((item) => item.slug !== product.slug);
  const telHref = getTelHref(settings.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber || OFFICIAL_CONTACT.whatsappNumber,
    `Hello SG FINANCE, I would like to enquire about ${product.title}.`
  );

  return (
    <>
      <SeoHead
        title={product.seoTitle}
        description={product.seoDescription}
        path={product.route}
      />

      {/* 1. Architectural Editorial Hero */}
      <section className="bg-[#F7F5F0] border-b border-[#E5DFD3] pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#747C86]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#0B1628] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/services" className="hover:text-[#0B1628] transition-colors">
                  Loan Options
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#0B1628] font-medium">{product.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-7 h-px bg-[#B99752]" aria-hidden="true" />
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#747C86]">
                  {product.heroEyebrow}
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-[3.1rem] text-[#0B1628] leading-[1.09] tracking-[-0.01em]">
                {product.title}
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-[#4B5563] leading-[1.75] max-w-xl">
                {product.heroSummary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to={`/enquire?asset=${product.assetCategory}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#0B1628] text-white hover:bg-[#101F35] transition-colors whitespace-nowrap"
                >
                  Enquire About {product.assetCategory.charAt(0).toUpperCase() + product.assetCategory.slice(1)} Finance
                  <ArrowRight className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />
                </Link>
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#0B1628] bg-white border border-[#0B1628]/20 hover:border-[#B99752] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#B99752]" aria-hidden="true" />
                  Speak With Our Team
                </a>
              </div>

              <div className="pt-6 border-t border-[#E5DFD3] grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#747C86]">
                    Security Mechanism
                  </p>
                  <p className="mt-1 font-medium text-[#0B1628]">
                    {product.securityMechanismType}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#747C86]">
                    Location Served
                  </p>
                  <p className="mt-1 font-medium text-[#202A36]">
                    Pune, Maharashtra
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative bg-[#101F35] overflow-hidden border border-[#E5DFD3] aspect-[4/3]">
                <SiteImage
                  src={product.imagePath}
                  alt={product.imageAlt}
                  eager
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-xs text-[#747C86]">
                {product.securityMechanismLabel} · SG FINANCE, Pune
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Facility Explanation + Legal Security Mechanism Distinction */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#B99752]">
                Facility Overview
              </p>
              <h2 className="font-display text-3xl sm:text-[2.35rem] text-[#0B1628] leading-[1.15]">
                Understanding {product.title}
              </h2>
              <div className="space-y-5 text-[0.96875rem] text-[#4B5563] leading-[1.8] max-w-2xl">
                {product.facilityExplanation.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-5">
              <div className="bg-[#0B1628] text-white p-7 sm:p-9 space-y-5">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#D4BC85]" aria-hidden="true" />
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4BC85]">
                    Legal Structure · {product.securityMechanismLabel}
                  </p>
                </div>
                <h3 className="font-display text-2xl text-white leading-snug">
                  {product.securityMechanismType}
                </h3>
                <p className="text-sm text-slate-300 leading-[1.75]">
                  {product.securityMechanismSummary}
                </p>
                <div className="pt-4 border-t border-white/15">
                  <p className="text-xs text-slate-300/90 leading-[1.7]">
                    {product.securityLegalDistinction}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Eligible Collateral & Basic Documentation */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-t border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#B99752]">
                Collateral
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#0B1628] leading-snug">
                {product.eligibleCollateral.heading}
              </h2>
              <ul className="divide-y divide-[#DFD8CA] border-t border-b border-[#DFD8CA]">
                {product.eligibleCollateral.items.map((item) => (
                  <li key={item} className="py-4 flex items-start gap-3 text-sm sm:text-[0.9375rem] text-[#202A36] leading-relaxed">
                    <Check className="w-4 h-4 text-[#B99752] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#747C86] leading-relaxed">
                {product.eligibleCollateral.note}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-6 space-y-6">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#B99752]">
                Basic Documentation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#0B1628] leading-snug">
                Documentation typically requested during consultation.
              </h2>
              <div className="space-y-6">
                {product.documentation.map((group) => (
                  <div key={group.category} className="bg-white border border-[#E5DFD3] p-6 sm:p-7 space-y-3.5">
                    <h3 className="font-display text-xl text-[#0B1628]">{group.category}</h3>
                    <ul className="space-y-2.5 text-sm text-[#4B5563] leading-relaxed">
                      {group.items.map((docItem) => (
                        <li key={docItem} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#B99752] mt-2 shrink-0" aria-hidden="true" />
                          <span>{docItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Evaluation, Verification & Repayment Framework */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#B99752]">
                Evaluation &amp; Verification
              </p>
              <h2 className="font-display text-3xl sm:text-[2.35rem] text-[#0B1628] leading-[1.15]">
                How assessment is conducted.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {product.evaluationProcess.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.05}>
                  <div className="border-t border-[#E5DFD3] pt-6 space-y-3">
                    <span className="font-mono text-xs text-[#B99752] tabular-nums block">
                      {item.step}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl text-[#0B1628] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-[1.75]">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E5DFD3] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#B99752]">
                Repayment &amp; Agreement
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#0B1628] leading-snug">
                Clear written agreement prior to disbursement.
              </h2>
              <p className="text-sm text-[#4B5563] leading-[1.75]">
                Every obligation, release procedure, and contractual condition is documented clearly in writing before execution.
              </p>
            </div>
            <div className="lg:col-span-7 divide-y divide-[#E5DFD3] border-t border-b border-[#E5DFD3]">
              {product.repaymentAndAgreement.map((block) => (
                <div key={block.heading} className="py-6 space-y-2">
                  <h3 className="font-display text-xl text-[#0B1628]">{block.heading}</h3>
                  <p className="text-sm text-[#4B5563] leading-[1.75]">{block.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Important Customer Information */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0] border-t border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl space-y-4">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#747C86]">
              Important Customer Information
            </p>
            <ul className="space-y-2.5 text-xs sm:text-[0.84375rem] text-[#4B5563] leading-relaxed">
              {product.importantDisclosures.map((disclosure) => (
                <li key={disclosure} className="flex items-start gap-2.5">
                  <span className="font-mono text-[#B99752] shrink-0">—</span>
                  <span>{disclosure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Tailored Enquiry Section */}
      <section id="enquire-facility" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[#B99752]">
                Confidential Enquiry
              </p>
              <h2 className="font-display text-3xl sm:text-[2.35rem] text-[#0B1628] leading-[1.15]">
                Discuss {product.title} with our Pune team.
              </h2>
              <p className="text-sm sm:text-[0.9375rem] text-[#4B5563] leading-[1.75]">
                Your asset category is pre-selected in the form. Share basic details and our team will reach out during working hours to explain eligibility and next steps clearly.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B99752] text-[#0B1628] hover:bg-[#D4BC85] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call {settings.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0B1628] border border-[#0B1628]/20 hover:border-[#0B1628] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#B99752]" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                source={`service_${product.slug}`}
                defaultAssetCategory={product.assetCategory}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Other Secured Loan Options */}
      <section className="py-16 sm:py-20 bg-[#0B1628] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#D4BC85]">
                Explore Other Facilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-white">
                Additional Asset-Backed Lending Options
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#D4BC85] hover:text-white transition-colors whitespace-nowrap"
            >
              View all loan options
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                to={item.route}
                className="group border border-white/15 bg-[#101F35] hover:border-[#D4BC85]/60 transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0B1628]">
                  <SiteImage
                    src={item.imagePath}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#D4BC85]">
                    {item.index} · {item.securityMechanismLabel}
                  </p>
                  <h3 className="font-display text-xl text-white group-hover:text-[#D4BC85] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300/90 leading-relaxed flex-1">
                    {item.cardSummary}
                  </p>
                  <span className="pt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#D4BC85]">
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
