import type { SiteSettings } from '../types/site.ts';
import { formatIndianPhoneDisplay, OFFICIAL_CONTACT } from './contact.ts';

export const ASSETS = {
  heroEditorial: '/src/assets/images/hero_gold_editorial_1798726129518.jpg',
  serviceGold: '/src/assets/images/service_gold_finance_1798726128662.jpg',
  serviceSilver: '/src/assets/images/service_silver_finance_1798726127016.jpg',
  serviceProperty: '/src/assets/images/service_property_finance_1798726127978.jpg',
  serviceVehicle: '/src/assets/images/service_vehicle_finance_1798726128195.jpg',
  heroConsultationLegacy: '/src/assets/images/hero_editorial_consultation_1795699112721.jpg',
  servicesEvaluation: '/src/assets/images/editorial_asset_evaluation_1795699115034.jpg',
  aboutSanctuary: '/src/assets/images/editorial_pune_sanctuary_1795699119127.jpg',
  processConsultation: '/src/assets/images/editorial_consultation_meeting_1795699116800.jpg',
  ogShareCard: '/src/assets/images/og_sg_finance_share_1795591709430.jpg',
} as const;

export const LEGACY_DEFAULT_HERO_HEADLINE = 'Financial Clarity. Built on Trust.';
export const LEGACY_DEFAULT_HERO_SUBTITLE =
  'Thoughtful secured financial solutions, guided by transparency, confidentiality and a professional approach.';
export const REDESIGN_HERO_HEADLINE = 'Your Assets. Your Financial Possibilities.';
export const REDESIGN_HERO_SUBTITLE =
  'Access secured finance against eligible assets through a transparent and professionally managed lending process.';

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const DEFAULT_WHATSAPP_MESSAGE = OFFICIAL_CONTACT.whatsappPrefillMessage;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phoneDisplay: formatIndianPhoneDisplay(env.VITE_CONTACT_PHONE?.trim() || OFFICIAL_CONTACT.phoneDisplay),
  phoneHref: env.VITE_CONTACT_PHONE?.replace(/[^\d+]/g, '') || OFFICIAL_CONTACT.phoneHref,
  whatsappNumber: env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') || OFFICIAL_CONTACT.whatsappNumber,
  whatsappPrefillMessage: OFFICIAL_CONTACT.whatsappPrefillMessage,
  email: env.VITE_CONTACT_EMAIL?.trim() || OFFICIAL_CONTACT.email,
  addressLine: 'Office Visit by Appointment',
  cityRegion: OFFICIAL_CONTACT.cityRegion,
  workingHours: 'Monday to Saturday · By Appointment',
  mapsEmbedUrl: '',
  instagramUrl: '',
  facebookUrl: '',
  linkedinUrl: '',
  heroHeadline: REDESIGN_HERO_HEADLINE,
  heroSubtitle: REDESIGN_HERO_SUBTITLE,
  aboutIntro:
    'SG FINANCE is a Pune-based secured lending institution offering asset-backed finance against eligible gold, silver, property, and vehicle security. Every enquiry is handled with clear communication, confidentiality, and a documented lending process.',
  complianceBannerNote:
    'All financial enquiries and facilities are subject to eligibility assessment, asset evaluation and legal verification where applicable, documentation review, applicable laws in Maharashtra, India, and internal business approvals. Submitting an enquiry does not constitute loan approval.',
  privacyPolicyCustomNote:
    'Compliance Review Placeholder: Before public launch, insert the verified Legal Entity Name, Grievance Officer contact details, and registered office address in Pune, Maharashtra.',
  termsCustomNote:
    'Compliance Review Placeholder: Before public launch, confirm business registration particulars and jurisdiction clauses with qualified legal counsel in Maharashtra, India.',
  disclaimerCustomNote:
    'Compliance Review Placeholder: Verify that all applicable local registrations and statutory licences required under Maharashtra law are active prior to advertising or extending lending facilities.',
  loanTermsCustomNote:
    'Compliance Review Placeholder: Actual facility terms, collateral eligibility criteria, valuation methodology, security mechanism (pledge, mortgage, or hypothecation), charges, and repayment schedules are communicated exclusively in written sanctioned documentation and are never implied by website content.',
  googleAnalyticsId: env.VITE_GOOGLE_ANALYTICS_ID?.trim() || '',
  googleSiteVerification: env.VITE_GOOGLE_SITE_VERIFICATION?.trim() || '',
};

export interface ServiceDefinition {
  index: string;
  id: string;
  title: string;
  summary: string;
  details: string;
  keyPoints: string[];
}

export const SERVICE_DEFINITIONS: ServiceDefinition[] = [
  {
    index: '01',
    id: 'secured-lending',
    title: 'Secured Lending Solutions',
    summary:
      'Structured asset-backed finance supported by eligible gold, silver, property, or vehicle security, designed around clear documentation and transparent communication.',
    details:
      'We work with individuals and business owners in Pune and surrounding areas of Maharashtra who seek structured secured liquidity without ambiguity. Every discussion begins with understanding your requirement and explaining the appropriate security mechanism—physical pledge, property mortgage, or vehicle hypothecation—clearly.',
    keyPoints: [
      'Structured consultation tailored to your asset category and requirement',
      'Clear explanation of documentation and legal security formalities',
      'Subject to eligibility verification, applicable laws, and internal approvals',
    ],
  },
  {
    index: '02',
    id: 'pledged-assets',
    title: 'Loan Against Eligible Pledged Assets',
    summary:
      'Dedicated financing against eligible gold jewellery, gold bullion, and approved silver assets through transparent physical evaluation and formal pledge documentation.',
    details:
      'Eligible gold and silver assets are assessed carefully in person through an orderly weight and purity inspection process so customers understand how evaluation and custody work before proceeding further. Terms are finalized solely through formal written pledge documentation.',
    keyPoints: [
      'Confidential asset review conducted in a dedicated office setting',
      'Written inventory record of asset details and applicable conditions',
      'Asset eligibility and facility parameters remain subject to business policy and law',
    ],
  },
  {
    index: '03',
    id: 'short-term-assistance',
    title: 'Short-Term Financial Assistance',
    summary:
      'Practical short-term secured financial options structured to address immediate personal or working-capital liquidity needs responsibly.',
    details:
      'Whether bridging a scheduled business obligation or handling a time-sensitive requirement, our team outlines feasible secured options clearly so you can make an informed decision with full visibility into your commitments.',
    keyPoints: [
      'Direct communication with the SG FINANCE team in Pune',
      'No hidden commitments prior to formal review and written agreement',
      'All tenures, charges, and approvals remain subject to formal sanction',
    ],
  },
  {
    index: '04',
    id: 'customer-consultation',
    title: 'Customer Consultation and Assistance',
    summary:
      'One-to-one financial consultation to help you understand eligibility considerations, documentation requirements, and next steps before applying.',
    details:
      'Unsure whether gold, silver, property, or vehicle security best suits your requirement—or what documents may be needed? Submit an enquiry or speak with our team to receive straightforward answers before making any formal application decision.',
    keyPoints: [
      'Dedicated guidance via phone, WhatsApp, or scheduled office visit',
      'Respectful, private handling of personal and financial information',
      'Zero obligation attached to an initial consultation or enquiry',
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Enquiry',
    summary:
      'Share your contact details, asset category, and financing requirement confidentially online, by phone, or via WhatsApp.',
    detail:
      'Provide your basic information, select your eligible asset category (gold, silver, property, vehicle, or other), and receive an immediate enquiry reference code. No sensitive document uploads are requested online.',
  },
  {
    number: '02',
    title: 'Asset Evaluation',
    summary:
      'Eligible collateral is reviewed transparently—through in-person inspection for gold/silver or verification and legal scrutiny for property and vehicles.',
    detail:
      'Our team outlines the evaluation method specific to your asset type: physical weight and purity inspection for pledged precious metals, title verification and site review for property, or RC and condition inspection for vehicles.',
  },
  {
    number: '03',
    title: 'Terms & Agreement',
    summary:
      'Receive clear written terms covering documentation, security mechanism, repayment obligations, and applicable conditions before deciding to proceed.',
    detail:
      'Every sanctioned facility is governed solely by signed written agreements—pledge documentation for gold/silver, registered mortgage or title charge for property, or hypothecation agreement for vehicles.',
  },
  {
    number: '04',
    title: 'Disbursement',
    summary:
      'Following final verification, internal approval, and completed agreement formalities, approved funds are disbursed as documented.',
    detail:
      'Disbursement timelines depend on completion of KYC, asset/legal verification, and formal agreement execution. Submitting an enquiry does not guarantee approval.',
  },
];

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_PILLARS: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Asset-Focused Lending',
    description:
      'Every facility is structured around the real, verifiable value of eligible gold, silver, property, or vehicle security rather than generic unsecured assumptions.',
  },
  {
    index: '02',
    title: 'Clear and Transparent Terms',
    description:
      'Eligibility criteria, documentation checklists, security obligations, and repayment expectations are explained plainly in writing before any commitment.',
  },
  {
    index: '03',
    title: 'Professional Evaluation',
    description:
      'Assets are assessed methodically using appropriate procedures—in-person weight and purity checks for precious metals, and structured inspection and verification for property and vehicles.',
  },
  {
    index: '04',
    title: 'Confidential Customer Handling',
    description:
      'Personal information, financial requirements, and collateral discussions are kept strictly private with restricted, authorized staff access.',
  },
  {
    index: '05',
    title: 'Documented Lending Process',
    description:
      'Every stage—from initial enquiry reference to pledge receipts, mortgage deeds, or hypothecation agreements—is backed by orderly written records.',
  },
  {
    index: '06',
    title: 'Direct Customer Assistance',
    description:
      'Speak directly with our Pune team by telephone, WhatsApp, or scheduled appointment for straightforward answers at every step of your enquiry.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-secured-loan',
    question: 'What is a secured loan and what assets can be used?',
    answer:
      'A secured loan is a financing facility backed by eligible collateral. SG FINANCE focuses on asset-backed finance against eligible gold, silver, property, and vehicle security, as well as other eligible secured facilities where offered. Exact acceptance depends on ownership verification, asset evaluation, internal policy, and applicable laws in Maharashtra.',
  },
  {
    id: 'pledge-vs-mortgage-vs-hypothecation',
    question: 'How does gold/silver pledging differ from property or vehicle security?',
    answer:
      'Gold and silver loans operate through physical asset pledging, where the verified precious metal items are held under a documented pledge agreement until settlement. Property-backed finance uses legal security charges / mortgages backed by title verification and statutory documentation where applicable. Vehicle-backed finance uses hypothecation—a security charge endorsed on the Registration Certificate (RC) while the owner generally continues lawful use under the agreement.',
  },
  {
    id: 'how-enquiry-works',
    question: 'How does the enquiry process work?',
    answer:
      'Select your asset category and submit your contact details and indicative requirement online, or reach us on WhatsApp or phone. Our team assigns a reference code, reaches out during working hours via your preferred method, and explains the evaluation and documentation steps specific to your asset.',
  },
  {
    id: 'documents-required',
    question: 'What documents may be required?',
    answer:
      'Standard identity and address verification (KYC) is required for all facilities. Additional supporting records depend on the asset: purchase receipts/declarations where available for gold or silver; title deeds, property tax/index records for property; and RC, insurance, and PUC details for vehicles. Please do not upload sensitive documents through the public website enquiry form.',
  },
  {
    id: 'asset-evaluation',
    question: 'How is collateral evaluated?',
    answer:
      'Gold and silver assets undergo transparent weight and purity assessment in person. Properties undergo physical inspection and legal title scrutiny. Vehicles undergo condition inspection, RC verification, and existing-lien checks. Evaluation criteria and resulting terms are communicated clearly before you decide whether to proceed.',
  },
  {
    id: 'loan-eligibility',
    question: 'How is loan eligibility determined?',
    answer:
      'Eligibility is assessed individually based on KYC verification, lawful ownership and evaluation of the collateral, internal business policies, and compliance with applicable laws in Maharashtra, India. Submitting an enquiry does not guarantee eligibility or loan approval.',
  },
  {
    id: 'how-to-contact',
    question: 'How can I contact SG FINANCE?',
    answer:
      'You can reach SG FINANCE by submitting the online Enquire Now form, messaging us via WhatsApp, calling our Pune desk (+91 7038391002), or writing to in.sg.infra@gmail.com.',
  },
];
