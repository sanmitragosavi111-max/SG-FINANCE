import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import { ASSETS, SERVICE_DEFINITIONS } from '../config/defaults';
import { LENDING_PRODUCTS } from '../config/lendingProducts';
import { getTelHref, OFFICIAL_CONTACT } from '../config/contact';
import { useSite } from '../context/SiteContext';
import { SeoHead } from '../components/SeoHead';
import { SiteImage } from '../components/SiteImage';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppUrl } from '../utils/validation';

export function ServicesPage() {
  const { settings } = useSite();
  const telHref = getTelHref(settings.phoneHref);
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber || OFFICIAL_CONTACT.whatsappNumber,
    settings.whatsappPrefillMessage
  );

  return (
    <>
      <SeoHead
        title="Loan Options | SG FINANCE — Asset-Backed Finance in Pune"
        description="Explore SG FINANCE secured lending options in Pune, Maharashtra: gold-backed loans, silver-backed loans, loans against property, and vehicle-backed finance."
        path="/services"
      />

      {/* Editorial Split Page Header */}
      <section className="bg-[#F7F5F0] border-b border-[#E5DFD3] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-px bg-[#B99752]" aria-hidden="true" />
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
                  Secured Lending Options · Pune, Maharashtra
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl text-[#0B1628] leading-[1.09]">
                Asset-backed finance structured around clarity and documentation.
              </h1>
              <p className="text-base text-[#4B5563] leading-[1.75] max-w-2xl">
                SG FINANCE provides secured lending against eligible gold, silver, property, and vehicle assets—plus other eligible secured facilities where offered. We clearly distinguish physical asset pledging from property mortgage charges and vehicle hypothecation.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#0B1628] text-white hover:bg-[#101F35] transition-colors whitespace-nowrap"
                >
                  Request an Enquiry
                  <ArrowRight className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />
                </Link>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0B1628] bg-white border border-[#0B1628]/20 hover:border-[#B99752] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#B99752]" aria-hidden="true" />
                  Speak With Our Team
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[#E5DFD3] aspect-[4/3] bg-white">
                <SiteImage
                  src={ASSETS.servicesEvaluation}
                  alt="Structured secured-asset evaluation table with appraisal tray and folio"
                  eager
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Dedicated Asset-Backed Facility Cards */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#B99752]">
              Collateral Categories
            </p>
            <h2 className="font-display text-3xl sm:text-[2.5rem] text-[#0B1628] leading-[1.13]">
              Explore each secured lending facility in detail.
            </h2>
          </div>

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
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#B99752] mb-2">
                    {product.index} · {product.securityMechanismType}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0B1628] mb-3">
                    <Link to={product.route} className="hover:text-[#B99752] transition-colors">
                      {product.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-[0.9375rem] text-[#4B5563] leading-[1.7] mb-3">
                    {product.cardSummary}
                  </p>
                  <p className="text-xs text-[#747C86] leading-relaxed mb-6 flex-1">
                    {product.securityLegalDistinction}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={product.route}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1628] hover:text-[#B99752] transition-colors whitespace-nowrap"
                    >
                      View Facility Details
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/enquire?asset=${product.assetCategory}`}
                      className="text-xs font-medium text-[#747C86] hover:text-[#0B1628] underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Advisory & Service Framework */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-[#DFD8CA] border-t border-b border-[#DFD8CA]">
          {SERVICE_DEFINITIONS.map((service, idx) => (
            <Reveal key={service.id}>
              <article id={service.id} className="py-12 scroll-mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm text-[#B99752] tabular-nums">
                        {service.index}
                      </span>
                      <span className="text-xs font-medium text-[#747C86]">
                        Service Area {idx + 1} of {SERVICE_DEFINITIONS.length}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#0B1628] leading-snug">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#202A36] leading-[1.75]">
                      {service.summary}
                    </p>
                    <p className="text-[0.9375rem] text-[#4B5563] leading-[1.75]">
                      {service.details}
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-5">
                    <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#B99752]">
                      Key Considerations
                    </h3>
                    <ul className="space-y-3">
                      {service.keyPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-[#202A36] leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#B99752] shrink-0 mt-1" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 border-t border-[#E5DFD3] flex flex-wrap items-center gap-3">
                      <Link
                        to={`/enquire?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#0B1628] text-white hover:bg-[#101F35] transition-colors whitespace-nowrap"
                      >
                        Enquire Now
                        <ArrowRight className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />
                      </Link>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1628] border border-[#0B1628]/20 hover:border-[#0B1628] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#B99752]" aria-hidden="true" />
                        WhatsApp Us
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Governance Band */}
      <section className="py-16 sm:py-20 bg-[#0B1628] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#D4BC85]">
                Transparent Conditions &amp; Governance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-white leading-snug">
                Every facility is governed strictly by verification and written documentation.
              </h2>
              <p className="text-sm sm:text-[0.9375rem] text-slate-300 leading-[1.75]">
                We do not publish generic interest rates, LTV percentages, or approval guarantees online. {settings.complianceBannerNote} Review our{' '}
                <Link
                  to="/loan-terms"
                  className="text-[#D4BC85] underline underline-offset-4 hover:text-white"
                >
                  Loan Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link
                  to="/disclaimer"
                  className="text-[#D4BC85] underline underline-offset-4 hover:text-white"
                >
                  Disclaimer
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B99752] text-[#0B1628] hover:bg-[#D4BC85] transition-colors whitespace-nowrap"
              >
                View 4-Step Process
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
