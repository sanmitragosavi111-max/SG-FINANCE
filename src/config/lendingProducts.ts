export type LendingProductSlug = 'gold-loan' | 'silver-loan' | 'property-loan' | 'vehicle-loan';

export type AssetCategoryId = 'gold' | 'silver' | 'property' | 'vehicle' | 'other';

export interface LendingProductDefinition {
  index: string;
  slug: LendingProductSlug;
  route: `/services/${LendingProductSlug}`;
  assetCategory: Exclude<AssetCategoryId, 'other'>;
  shortLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroSummary: string;
  cardSummary: string;
  eligibilityOverview: string;
  securityMechanismLabel: string;
  securityMechanismType: 'Physical Asset Pledge' | 'Registered Property Charge / Mortgage' | 'Vehicle Hypothecation / Security Charge';
  securityMechanismSummary: string;
  securityLegalDistinction: string;
  imagePath: string;
  imageAlt: string;
  facilityExplanation: string[];
  eligibleCollateral: {
    heading: string;
    items: string[];
    note: string;
  };
  documentation: {
    category: string;
    items: string[];
  }[];
  evaluationProcess: {
    step: string;
    title: string;
    detail: string;
  }[];
  repaymentAndAgreement: {
    heading: string;
    body: string;
  }[];
  importantDisclosures: string[];
}

export const LENDING_PRODUCTS: LendingProductDefinition[] = [
  {
    index: '01',
    slug: 'gold-loan',
    route: '/services/gold-loan',
    assetCategory: 'gold',
    shortLabel: 'Gold-backed Finance',
    title: 'Gold-backed Finance',
    seoTitle: 'Gold-Backed Loans in Pune | Secured Gold Finance — SG FINANCE',
    seoDescription:
      'Confidential gold-backed loans in Pune, Maharashtra against eligible pledged gold jewellery and bullion, with transparent evaluation and documented terms.',
    heroEyebrow: 'Physical Asset Pledge · Pune, Maharashtra',
    heroSummary:
      'Access structured short-term or planned liquidity against eligible gold jewellery or bullion through transparent purity assessment and formal written pledge documentation.',
    cardSummary:
      'Secured financing backed by eligible gold ornaments or approved bullion, assessed carefully in person under a documented physical pledge agreement.',
    eligibilityOverview:
      'Individual owners with verifiable identity documents (KYC) and lawful ownership of eligible gold items.',
    securityMechanismLabel: 'Physical Pledge',
    securityMechanismType: 'Physical Asset Pledge',
    securityMechanismSummary:
      'Gold ornaments or eligible bullion are physically handed over and held in custody under a written pledge agreement until the facility is settled in accordance with signed terms.',
    securityLegalDistinction:
      'Unlike property mortgages or vehicle hypothecation, a gold-backed facility operates through physical asset pledging. Title remains with the lawful owner while physical possession of the pledged gold is documented and held under agreement during the active facility.',
    imagePath: '/src/assets/images/service_gold_finance_1798726128662.jpg',
    imageAlt: 'Classic Indian gold bangles and fine gold bars resting on warm ivory travertine stone in soft daylight',
    facilityExplanation: [
      'A gold-backed loan allows individuals and business owners to unlock liquidity from eligible gold assets they already own without permanently selling family ornaments or bullion holdings.',
      'At SG FINANCE, every gold-backed enquiry begins with a private consultation to understand your requirement, explain the documentation process clearly, and arrange an in-person assessment at our Pune consultation desk.',
      'We intentionally do not publish indicative interest rates, per-gram amounts, or loan-to-value percentages online. Exact sanctioned terms are assessed individually and set out exclusively in signed written documentation prior to disbursement.',
    ],
    eligibleCollateral: {
      heading: 'Eligible Gold Collateral Overview',
      items: [
        'Personal Indian gold jewellery and ornaments (bangles, chains, necklaces, rings, and similar items) in wearable or intact condition',
        'Eligible hallmarked or stamped gold coins and bullion bars, subject to verification policy',
        'Net gold weight is considered after excluding stones, enamelling, or non-gold attachments where applicable',
      ],
      note: 'Final acceptance of any gold item remains strictly subject to in-person purity assessment, verification of lawful ownership, internal lending policy, and applicable laws in Maharashtra.',
    },
    documentation: [
      {
        category: 'Identity & Address Verification (KYC)',
        items: [
          'Valid government-issued photo identity proof',
          'Current residential address proof in Maharashtra or India',
          'Recent passport-size photograph, if requested during formal processing',
        ],
      },
      {
        category: 'Asset & Ownership Support',
        items: [
          'Purchase invoice or receipt, where available (helpful but assessed alongside declaration)',
          'Signed ownership declaration for the pledged gold items',
          'Please do not upload identity or bank documents on this website enquiry form',
        ],
      },
    ],
    evaluationProcess: [
      {
        step: '01',
        title: 'Private Consultation & Weight Check',
        detail:
          'Items presented at the desk are weighed accurately in your presence, with non-gold elements noted clearly before assessment.',
      },
      {
        step: '02',
        title: 'Purity Assessment & Eligibility Review',
        detail:
          'Gold purity is checked using non-destructive or mutually agreed standard assessment methods as part of internal verification.',
      },
      {
        step: '03',
        title: 'Documented Pledge Receipt & Agreement',
        detail:
          'Every item description, net weight, repayment obligation, and release condition is recorded in written documentation before you decide to proceed.',
      },
    ],
    repaymentAndAgreement: [
      {
        heading: 'Written Terms Before Commitment',
        body: 'No obligation exists until you review and sign the written facility and pledge agreement detailing sanctioned amount, tenure, applicable charges, and repayment schedule.',
      },
      {
        heading: 'Release & Redemption Procedure',
        body: 'Upon full settlement of dues strictly in accordance with the executed agreement, pledged gold items are returned to the verified borrower against signed acknowledgement.',
      },
      {
        heading: 'Transparent Communication on Dues',
        body: 'Repayment obligations, renewal possibilities if offered, and remedies in the event of non-payment are clearly documented in the signed agreement prior to disbursement.',
      },
    ],
    importantDisclosures: [
      'SG FINANCE is not a bank, NBFC, or RBI-regulated deposit-taking institution unless verified statutory registration particulars are explicitly published.',
      'Submitting an online enquiry or completing a purity assessment does not guarantee loan approval.',
      'No unverified claims regarding third-party insurance coverage, vault certifications, or fixed interest/LTV rates are made on this website.',
      'All gold-backed facilities are subject to applicable laws in Maharashtra, India, KYC verification, and signed written agreements.',
    ],
  },
  {
    index: '02',
    slug: 'silver-loan',
    route: '/services/silver-loan',
    assetCategory: 'silver',
    shortLabel: 'Silver-backed Finance',
    title: 'Silver-backed Finance',
    seoTitle: 'Silver-Backed Loans in Pune | Secured Silver Finance — SG FINANCE',
    seoDescription:
      'Structured silver-backed loans in Pune, Maharashtra against eligible pledged silver bars, coins, and articles, with clear verification and documented terms.',
    heroEyebrow: 'Physical Asset Pledge · Pune, Maharashtra',
    heroSummary:
      'Explore secured financing supported by eligible silver bullion, coins, or approved silver articles through orderly physical evaluation and transparent written documentation.',
    cardSummary:
      'Secured lending against eligible silver bullion, coins, or approved silver articles held transparently under a formal written pledge agreement.',
    eligibilityOverview:
      'Individuals and business owners holding eligible, verifiable silver assets with lawful ownership and standard KYC documentation.',
    securityMechanismLabel: 'Physical Pledge',
    securityMechanismType: 'Physical Asset Pledge',
    securityMechanismSummary:
      'Eligible silver articles, coins, or bullion are physically verified, catalogued by weight and purity, and held under a written pledge agreement until the facility is fully settled.',
    securityLegalDistinction:
      'Silver-backed finance relies on physical asset pledging—distinct from property mortgages or vehicle hypothecation. Physical possession of the pledged silver is documented in a formal receipt while ownership rights remain governed by the executed pledge agreement.',
    imagePath: '/src/assets/images/service_silver_finance_1798726127016.jpg',
    imageAlt: 'Brushed silver bullion bars and smooth silver coins arranged symmetrically on dark matte basalt stone',
    facilityExplanation: [
      'Silver-backed finance offers a practical way for eligible customers in Pune and across Maharashtra to address short-term or structured funding needs by pledging silver holdings rather than liquidating them.',
      'Because silver weight, purity grades, and market characteristics differ across articles, coins, and bars, every enquiry is reviewed carefully on an individual basis through in-person evaluation.',
      'All terms—including sanctioned amount, repayment structure, applicable charges, and redemption conditions—are finalized solely through formal written documentation after verification.',
    ],
    eligibleCollateral: {
      heading: 'Eligible Silver Collateral Overview',
      items: [
        'Eligible silver bullion bars and stamped investment-grade silver coins',
        'Solid silver articles, utensils, or ornaments meeting purity and condition assessment standards',
        'Mixed-metal or heavily lacquered articles are assessed strictly on eligible net silver content, if accepted',
      ],
      note: 'Acceptance of silver collateral is determined individually based on purity verification, storage feasibility, lawful ownership checks, and current internal policy.',
    },
    documentation: [
      {
        category: 'Identity & Address Verification (KYC)',
        items: [
          'Valid government-issued photo identity proof',
          'Current residential address proof',
          'Contact confirmation and recent photograph where required for formal onboarding',
        ],
      },
      {
        category: 'Collateral Supporting Records',
        items: [
          'Purchase invoice, hallmark note, or assay certificate, where available',
          'Signed ownership declaration covering the silver items presented',
          'Never share sensitive identity numbers or document scans via the public enquiry form',
        ],
      },
    ],
    evaluationProcess: [
      {
        step: '01',
        title: 'Enquiry & Feasibility Discussion',
        detail:
          'Share the approximate silver category and requirement so our team can confirm whether an in-person evaluation appointment is suitable.',
      },
      {
        step: '02',
        title: 'Gross & Net Weight Inspection',
        detail:
          'Items are inspected, weighed, and assessed for silver purity transparently in the customer’s presence.',
      },
      {
        step: '03',
        title: 'Written Inventory & Facility Agreement',
        detail:
          'Accepted items are catalogued accurately in a written pledge receipt alongside clear repayment and release conditions.',
      },
    ],
    repaymentAndAgreement: [
      {
        heading: 'Transparent Agreement Terms',
        body: 'Sanctioned amount, applicable charges, tenure, and repayment schedule are presented in clear written form before you decide to execute the pledge agreement.',
      },
      {
        heading: 'Documented Asset Return',
        body: 'Upon completion of all contractual repayment obligations, the exact catalogued silver items are handed back against verified identity and signed acknowledgement.',
      },
      {
        heading: 'Remedies & Clarity',
        body: 'Any overdue process, notice requirement, and contractual remedy are governed solely by the signed written agreement and applicable Indian law.',
      },
    ],
    importantDisclosures: [
      'SG FINANCE does not advertise guaranteed silver loan amounts, fixed per-kilogram rates, or instant approvals online.',
      'Physical silver storage and handling are governed by internal office procedures and written documentation—no unverified vault certification or insurance claims are implied.',
      'Availability of silver-backed facilities may vary based on asset type, quantity, and prevailing business policy in Pune, Maharashtra.',
      'SG FINANCE is not a bank, NBFC, or RBI-regulated institution unless verified statutory registration details are explicitly published.',
    ],
  },
  {
    index: '03',
    slug: 'property-loan',
    route: '/services/property-loan',
    assetCategory: 'property',
    shortLabel: 'Property-backed Finance',
    title: 'Property-backed Finance',
    seoTitle: 'Loan Against Property in Pune | Secured Property Finance — SG FINANCE',
    seoDescription:
      'Explore structured property-backed finance and loans against eligible residential or commercial property in Pune, Maharashtra with documented legal verification.',
    heroEyebrow: 'Registered Security / Mortgage · Pune, Maharashtra',
    heroSummary:
      'Structured secured lending against eligible residential, commercial, or approved plot properties, backed by thorough legal title verification and registered security documentation.',
    cardSummary:
      'Secured financing backed by eligible residential, commercial, or plot property in Pune and Maharashtra through legal title review and mortgage documentation.',
    eligibilityOverview:
      'Property owners with clear, verifiable title records, completed statutory approvals where applicable, and documented KYC compliance.',
    securityMechanismLabel: 'Property Mortgage',
    securityMechanismType: 'Registered Property Charge / Mortgage',
    securityMechanismSummary:
      'Unlike gold or silver, property cannot be physically handed over. Instead, security is established through formal legal title verification, deposit of original title deeds where applicable, and/or registered mortgage charge execution in accordance with Maharashtra law.',
    securityLegalDistinction:
      'CRITICAL LEGAL DISTINCTION: Property-backed finance does NOT use physical pledging like jewellery. It involves a legal security interest / mortgage created over immovable property, independent legal title scrutiny, valuation assessment, and statutory registration requirements where applicable under Indian and Maharashtra law.',
    imagePath: '/src/assets/images/service_property_finance_1798726127978.jpg',
    imageAlt: 'Contemporary Indian sandstone and glass residential and commercial property in Pune at twilight',
    facilityExplanation: [
      'Property-backed finance allows eligible property owners to raise structured secured capital for business expansion, planned obligations, or significant liquidity needs while retaining physical occupancy and day-to-day use of the property.',
      'Because immovable property carries distinct legal, municipal, and ownership considerations, every enquiry requires careful review of title chain documents, physical site inspection, and formal legal compliance.',
      'SG FINANCE coordinates each step transparently so property owners understand the documentation timeline, evaluation process, and binding mortgage obligations before executing any agreement.',
    ],
    eligibleCollateral: {
      heading: 'Eligible Property Collateral Overview',
      items: [
        'Self-occupied or leased residential apartments, bungalows, or independent houses in Pune and eligible areas of Maharashtra',
        'Completed commercial offices, shops, or approved business premises with clear marketable title',
        'Select clear-title non-agricultural (NA) plots or other immovable properties, strictly subject to policy review',
      ],
      note: 'Eligibility depends heavily on clear ownership title, legal enforceability, absence of unapproved disputes or encumbrances, property location, and applicable Maharashtra statutory rules.',
    },
    documentation: [
      {
        category: 'Applicant & Co-Owner KYC',
        items: [
          'Valid government-issued photo identity and residential address proofs for all owners/co-applicants',
          'Income or business financial background records, where requested during underwriting review',
          'Do not submit original documents or sensitive personal IDs through this website form',
        ],
      },
      {
        category: 'Property Title & Statutory Records',
        items: [
          'Registered sale deed / chain of title documents and property tax receipts',
          'Society share certificate, index II, 7/12 extract or property card (PR Card) as applicable to the property type',
          'Approved building plans, completion/occupancy certificate, or existing encumbrance details if any',
        ],
      },
    ],
    evaluationProcess: [
      {
        step: '01',
        title: 'Initial Enquiry & Property Overview',
        detail:
          'Provide high-level details such as property type, city/locality, and ownership status so our team can confirm initial suitability.',
      },
      {
        step: '02',
        title: 'Physical Inspection & Legal Title Scrutiny',
        detail:
          'Copies of relevant title documents undergo verification alongside physical inspection and marketability assessment.',
      },
      {
        step: '03',
        title: 'Mortgage Documentation & Statutory Charge',
        detail:
          'Upon formal approval, loan terms and legal mortgage/security documentation are executed in full compliance with applicable Maharashtra registration and stamp duty requirements.',
      },
    ],
    repaymentAndAgreement: [
      {
        heading: 'Occupancy With Legal Charge',
        body: 'The borrower generally retains possession and permitted use of the property while a documented legal security interest / mortgage remains in force until full settlement.',
      },
      {
        heading: 'Formal Written Sanction & Statutory Costs',
        body: 'Sanctioned amount, repayment schedule, applicable charges, and any statutory stamp duty or registration expenses are clearly communicated in writing before execution.',
      },
      {
        heading: 'Charge Release Upon Closure',
        body: 'Once all facility obligations are discharged in full, formal release/reconveyance documentation is completed and original deposited deeds (if any) are returned against signed acknowledgement.',
      },
    ],
    importantDisclosures: [
      'Property-backed facilities require formal legal verification and written mortgage execution; submitting an online enquiry does not constitute sanction or approval.',
      'Timeline depends on completeness of title chain documents, legal scrutiny, and applicable statutory registration procedures.',
      'No indicative interest rates, LTV percentages, or assured approval amounts are published on this website.',
      'SG FINANCE is not a bank, NBFC, or RBI-regulated institution unless verified statutory registration particulars are explicitly published.',
    ],
  },
  {
    index: '04',
    slug: 'vehicle-loan',
    route: '/services/vehicle-loan',
    assetCategory: 'vehicle',
    shortLabel: 'Vehicle-backed Finance',
    title: 'Vehicle-backed Finance',
    seoTitle: 'Vehicle-Backed Loans in Pune | Secured Auto Finance — SG FINANCE',
    seoDescription:
      'Explore vehicle-backed finance in Pune, Maharashtra against eligible owned vehicles through verification, valuation, and documented hypothecation procedures.',
    heroEyebrow: 'Hypothecation / Security Charge · Pune, Maharashtra',
    heroSummary:
      'Access structured secured financing against eligible owned private or commercial vehicles, supported by transparent inspection, RC verification, and formal hypothecation documentation.',
    cardSummary:
      'Secured lending supported by eligible owned vehicles through physical condition verification and formal hypothecation / security charge documentation.',
    eligibilityOverview:
      'Registered vehicle owners with valid KYC, clear ownership records, active insurance, and eligible vehicle condition and age.',
    securityMechanismLabel: 'Hypothecation',
    securityMechanismType: 'Vehicle Hypothecation / Security Charge',
    securityMechanismSummary:
      'Security over an eligible vehicle is typically established through a formal loan-cum-hypothecation agreement and statutory endorsement on the vehicle’s Registration Certificate (RC) with the relevant Regional Transport Office (RTO), rather than physical pledging of ornaments.',
    securityLegalDistinction:
      'CRITICAL LEGAL DISTINCTION: Vehicle-backed finance uses hypothecation (a registered security charge noted against the vehicle RC), allowing the owner to continue lawful day-to-day use of the vehicle under agreed terms. This differs fundamentally from physical pledging of gold/silver and from registered mortgages over immovable property.',
    imagePath: '/src/assets/images/service_vehicle_finance_1798726128195.jpg',
    imageAlt: 'Dark midnight navy executive sedan parked inside a minimalist travertine and concrete pavilion',
    facilityExplanation: [
      'Vehicle-backed finance enables eligible vehicle owners in Pune and Maharashtra to access secured liquidity based on an owned vehicle while continuing to operate it under agreed facility terms.',
      'Every enquiry evaluates the vehicle category, make, model, manufacturing year, registration jurisdiction, ownership history, insurance status, and physical condition before confirming eligibility.',
      'Because vehicle security relies on statutory RC records and hypothecation formalities, all requirements and agreement obligations are explained plainly before any step is executed.',
    ],
    eligibleCollateral: {
      heading: 'Eligible Vehicle Collateral Overview',
      items: [
        'Eligible privately registered four-wheelers (sedans, hatchbacks, SUVs) in sound running condition',
        'Select commercial or business-use vehicles, subject to verification of permits and internal policy',
        'Vehicles with clear registration status and no conflicting undisclosed liens or active disputes',
      ],
      note: 'Acceptable vehicle types, model-age norms, and documentation rules remain strictly subject to internal lending policy, physical inspection, and RTO compliance in Maharashtra.',
    },
    documentation: [
      {
        category: 'Registered Owner KYC',
        items: [
          'Valid government-issued photo identity and residential address proof of the registered owner',
          'Standard contact details and any supporting income/business details if requested',
          'Do not upload RC scans, insurance PDFs, or ID numbers through the public enquiry form',
        ],
      },
      {
        category: 'Vehicle & RTO Documentation',
        items: [
          'Original/verified Registration Certificate (RC) details',
          'Valid motor insurance policy and Pollution Under Control (PUC) certificate',
          'Existing loan closure / No Objection Certificate (NOC), if previously hypothecated',
        ],
      },
    ],
    evaluationProcess: [
      {
        step: '01',
        title: 'Vehicle Summary & Eligibility Check',
        detail:
          'Share basic vehicle details (type, make, model, year, and registration city) during your enquiry for an initial review.',
      },
      {
        step: '02',
        title: 'Physical Inspection & RC Verification',
        detail:
          'Vehicle condition, chassis/engine details, ownership record, insurance status, and any existing hypothecation are verified transparently.',
      },
      {
        step: '03',
        title: 'Hypothecation Agreement & Endorsement',
        detail:
          'Approved facilities are documented through a signed loan-cum-hypothecation agreement and required RTO hypothecation formalities.',
      },
    ],
    repaymentAndAgreement: [
      {
        heading: 'Continued Lawful Use',
        body: 'Under a hypothecation arrangement, the registered owner retains possession and lawful operation of the vehicle, subject to maintaining valid insurance and fulfilling written agreement obligations.',
      },
      {
        heading: 'Written Repayment Terms',
        body: 'Repayment schedule, applicable charges, insurance maintenance obligations, and default remedies are detailed strictly in the signed written agreement prior to disbursement.',
      },
      {
        heading: 'Hypothecation Termination on Closure',
        body: 'Upon full settlement of dues in accordance with the agreement, applicable closure documents are issued to facilitate removal of the hypothecation endorsement from the RC with the RTO.',
      },
    ],
    importantDisclosures: [
      'SG FINANCE does not advertise fixed vehicle financing percentages, guaranteed approvals, or unpublished interest rates online.',
      'RTO hypothecation endorsement and statutory charges, where applicable, follow prevailing Maharashtra Motor Vehicles rules and written agreement terms.',
      'Vehicles with unresolved legal disputes, invalid registration, or undisclosed active liens may be ineligible.',
      'SG FINANCE is not a bank, NBFC, or RBI-regulated institution unless verified statutory registration particulars are explicitly published.',
    ],
  },
];

export function getLendingProductBySlug(slug: string): LendingProductDefinition | undefined {
  return LENDING_PRODUCTS.find((item) => item.slug === slug);
}

export function getLendingProductByCategory(
  category: AssetCategoryId
): LendingProductDefinition | undefined {
  if (category === 'other') return undefined;
  return LENDING_PRODUCTS.find((item) => item.assetCategory === category);
}
