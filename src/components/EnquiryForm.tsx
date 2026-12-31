import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, AlertCircle, ArrowRight, Phone } from 'lucide-react';
import {
  PREFERRED_CONTACT_METHODS,
  REQUIREMENT_TYPES,
} from '../types/site';
import type { EnquiryFormInput } from '../types/site';
import type { AssetCategoryId } from '../config/lendingProducts';
import {
  ASSET_CATEGORY_OPTIONS,
  EMPTY_ASSET_DETAILS,
  composeEnquiryMessageWithAsset,
  mapAssetCategoryToRequirement,
} from '../utils/assetEnquiry';
import type { AssetConditionalDetails } from '../utils/assetEnquiry';
import { submitEnquiry } from '../services/firestoreService';
import { useSite } from '../context/SiteContext';
import { OFFICIAL_CONTACT, getTelHref } from '../config/contact';
import { buildEnquiryWhatsAppUrl } from '../utils/enquiryNotifications';
import type { EnquiryNotificationPayload } from '../utils/enquiryNotifications';

interface EnquiryFormProps {
  source: string;
  compact?: boolean;
  defaultRequirement?: string;
  defaultAssetCategory?: AssetCategoryId;
}

const INITIAL_FORM: EnquiryFormInput = {
  fullName: '',
  mobileNumber: '',
  email: '',
  city: 'Pune',
  requiredAmount: '',
  requirementType: REQUIREMENT_TYPES[0],
  preferredContact: PREFERRED_CONTACT_METHODS[0],
  message: '',
  consentAccepted: false,
};

export function EnquiryForm({
  source,
  compact = false,
  defaultRequirement,
  defaultAssetCategory = 'gold',
}: EnquiryFormProps) {
  const { settings } = useSite();
  const [assetCategory, setAssetCategory] = useState<AssetCategoryId>(defaultAssetCategory);
  const [assetDetails, setAssetDetails] = useState<AssetConditionalDetails>(EMPTY_ASSET_DETAILS);
  const [form, setForm] = useState<EnquiryFormInput>({
    ...INITIAL_FORM,
    requirementType: defaultRequirement || mapAssetCategoryToRequirement(defaultAssetCategory),
  });
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof EnquiryFormInput, string>>
  >({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedDetails, setSubmittedDetails] = useState<EnquiryNotificationPayload | null>(null);

  useEffect(() => {
    setAssetCategory(defaultAssetCategory);
    setForm((prev) => ({
      ...prev,
      requirementType: defaultRequirement || mapAssetCategoryToRequirement(defaultAssetCategory),
    }));
  }, [defaultAssetCategory, defaultRequirement]);

  function handleSelectAsset(nextCategory: AssetCategoryId) {
    setAssetCategory(nextCategory);
    setForm((prev) => ({
      ...prev,
      requirementType: mapAssetCategoryToRequirement(nextCategory),
    }));
    if (formError) setFormError(null);
  }

  function updateAssetDetail<K extends keyof AssetConditionalDetails>(
    key: K,
    value: AssetConditionalDetails[K]
  ): void {
    setAssetDetails((prev) => ({ ...prev, [key]: value }));
  }

  function updateField<K extends keyof EnquiryFormInput>(
    key: K,
    value: EnquiryFormInput[K]
  ): void {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (formError) setFormError(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    const submissionPayload: EnquiryFormInput = {
      ...form,
      requirementType: mapAssetCategoryToRequirement(assetCategory),
      message: composeEnquiryMessageWithAsset(assetCategory, assetDetails, form.message, 1000),
    };

    try {
      const outcome = await submitEnquiry(submissionPayload, source, honeypot);
      if (!outcome.ok) {
        if (outcome.fieldErrors) {
          setFieldErrors(outcome.fieldErrors);
        }
        setFormError(
          outcome.errorMessage || 'Please check the form fields and try again.'
        );
        return;
      }

      setSubmittedDetails(
        outcome.submittedPayload ?? {
          enquiryId: outcome.enquiryId || outcome.referenceCode || 'SGF-RECEIVED',
          referenceCode: outcome.referenceCode || 'SGF-RECEIVED',
          fullName: submissionPayload.fullName.trim(),
          mobileNumber: submissionPayload.mobileNumber.trim(),
          email: submissionPayload.email.trim(),
          requirementType: submissionPayload.requirementType,
          requiredAmount: submissionPayload.requiredAmount.trim(),
          city: submissionPayload.city.trim(),
          preferredContact: submissionPayload.preferredContact,
          message: submissionPayload.message.trim(),
          source,
          submittedAtIso: new Date().toISOString(),
        }
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedDetails) {
    const whatsappFollowUp = buildEnquiryWhatsAppUrl(
      settings.whatsappNumber || OFFICIAL_CONTACT.whatsappNumber,
      submittedDetails
    );
    const callHref = getTelHref(settings.phoneHref || OFFICIAL_CONTACT.phoneHref);

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#E5DFD3] p-7 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-5 flex-1">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#B99752] mb-1.5">
                Enquiry Recorded
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#0B1628]">
                Thank you for contacting SG FINANCE.
              </h3>
            </div>
            <p className="text-sm sm:text-[0.9375rem] text-[#4B5563] leading-relaxed">
              Your enquiry has been securely recorded for review by the SG FINANCE team. An authorized representative will reach out via your preferred contact method during working hours. You may also send your pre-filled enquiry summary directly on WhatsApp or call our office below. Please note that submitting an enquiry does not constitute loan approval.
            </p>
            <div className="bg-[#F7F5F0] border border-[#E5DFD3] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#747C86]">Enquiry ID</span>
              <span className="font-mono text-sm font-medium text-[#0B1628] tabular-nums">
                {submittedDetails.referenceCode}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappFollowUp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#0B1628] text-white hover:bg-[#101F35] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />
                Send Enquiry on WhatsApp
              </a>
              <a
                href={callHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#B99752] text-[#0B1628] hover:bg-[#D4BC85] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Us
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedDetails(null);
                  setAssetDetails(EMPTY_ASSET_DETAILS);
                  setForm({
                    ...INITIAL_FORM,
                    requirementType:
                      defaultRequirement || mapAssetCategoryToRequirement(defaultAssetCategory),
                  });
                  setAssetCategory(defaultAssetCategory);
                }}
                className="px-4 py-3 text-sm font-medium text-[#202A36] border border-[#E5DFD3] hover:border-[#0B1628] transition-colors cursor-pointer whitespace-nowrap"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full px-4 py-3 text-sm text-[#202A36] bg-[#FCFBF9] border outline-none transition-colors duration-150 placeholder:text-[#9CA3AF]';

  const activeCategoryMeta = ASSET_CATEGORY_OPTIONS.find((opt) => opt.id === assetCategory);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#E5DFD3] ${compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'}`}
    >
      {/* Hidden anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website-${source}`}>Company Website</label>
        <input
          id={`website-${source}`}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 p-4 bg-red-50/90 border border-red-200 text-red-900 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      {/* Step 1: Asset Category Selector */}
      <fieldset className="mb-7 pb-6 border-b border-[#F0ECE4]">
        <legend className="block font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#747C86] mb-3">
          Select Eligible Asset Category <span className="text-red-700">*</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {ASSET_CATEGORY_OPTIONS.map((option) => {
            const selected = assetCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectAsset(option.id)}
                aria-pressed={selected}
                className={`px-3 py-3 text-sm font-medium border transition-colors cursor-pointer text-center whitespace-nowrap ${
                  selected
                    ? 'bg-[#0B1628] text-white border-[#0B1628]'
                    : 'bg-[#FCFBF9] text-[#202A36] border-[#DDD6C8] hover:border-[#B99752]'
                }`}
              >
                {option.shortLabel}
              </button>
            );
          })}
        </div>
        {activeCategoryMeta && (
          <p className="mt-2.5 text-xs text-[#747C86]">{activeCategoryMeta.hint}</p>
        )}

        {/* Conditional Fields Based on Selected Asset Category */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {assetCategory === 'gold' && (
            <>
              <div>
                <label
                  htmlFor={`goldItemType-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Gold Item Type
                </label>
                <select
                  id={`goldItemType-${source}`}
                  value={assetDetails.goldItemType}
                  onChange={(e) => updateAssetDetail('goldItemType', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                >
                  <option value="">Select item type</option>
                  <option value="Jewellery / Ornaments">Jewellery / Ornaments</option>
                  <option value="Gold Coins / Bullion">Gold Coins / Bullion</option>
                  <option value="Mixed Gold Items">Mixed Gold Items</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`goldApproxWeight-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Approx. Weight (Optional)
                </label>
                <input
                  id={`goldApproxWeight-${source}`}
                  type="text"
                  maxLength={30}
                  placeholder="e.g., 40 grams"
                  value={assetDetails.goldApproxWeight}
                  onChange={(e) => updateAssetDetail('goldApproxWeight', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                />
              </div>
              <div>
                <label
                  htmlFor={`goldPurity-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Purity, if known
                </label>
                <select
                  id={`goldPurity-${source}`}
                  value={assetDetails.goldPurity}
                  onChange={(e) => updateAssetDetail('goldPurity', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                >
                  <option value="">Not sure / To be verified</option>
                  <option value="22K">22K</option>
                  <option value="24K">24K</option>
                  <option value="18K">18K</option>
                </select>
              </div>
            </>
          )}

          {assetCategory === 'silver' && (
            <>
              <div>
                <label
                  htmlFor={`silverItemType-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Silver Item Type
                </label>
                <select
                  id={`silverItemType-${source}`}
                  value={assetDetails.silverItemType}
                  onChange={(e) => updateAssetDetail('silverItemType', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                >
                  <option value="">Select item type</option>
                  <option value="Silver Bars / Bullion">Silver Bars / Bullion</option>
                  <option value="Silver Coins">Silver Coins</option>
                  <option value="Silver Articles / Utensils">Silver Articles / Utensils</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`silverApproxWeight-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Approx. Weight (Optional)
                </label>
                <input
                  id={`silverApproxWeight-${source}`}
                  type="text"
                  maxLength={30}
                  placeholder="e.g., 2 kg"
                  value={assetDetails.silverApproxWeight}
                  onChange={(e) => updateAssetDetail('silverApproxWeight', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                />
              </div>
              <div>
                <label
                  htmlFor={`silverPurity-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Purity, if known
                </label>
                <input
                  id={`silverPurity-${source}`}
                  type="text"
                  maxLength={24}
                  placeholder="e.g., 999 / Not sure"
                  value={assetDetails.silverPurity}
                  onChange={(e) => updateAssetDetail('silverPurity', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                />
              </div>
            </>
          )}

          {assetCategory === 'property' && (
            <>
              <div>
                <label
                  htmlFor={`propertyType-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id={`propertyType-${source}`}
                  value={assetDetails.propertyType}
                  onChange={(e) => updateAssetDetail('propertyType', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                >
                  <option value="">Select property type</option>
                  <option value="Residential Flat / House">Residential Flat / House</option>
                  <option value="Commercial Shop / Office">Commercial Shop / Office</option>
                  <option value="NA Plot / Land">NA Plot / Land</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`propertyOwnership-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Ownership Status
                </label>
                <select
                  id={`propertyOwnership-${source}`}
                  value={assetDetails.propertyOwnership}
                  onChange={(e) => updateAssetDetail('propertyOwnership', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                >
                  <option value="">Select status</option>
                  <option value="Sole Owner">Sole Owner</option>
                  <option value="Jointly Owned">Jointly Owned</option>
                  <option value="Existing Loan on Property">Existing Loan on Property</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`propertyLocality-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Locality / Area
                </label>
                <input
                  id={`propertyLocality-${source}`}
                  type="text"
                  maxLength={50}
                  placeholder="e.g., Kothrud, Pune"
                  value={assetDetails.propertyLocality}
                  onChange={(e) => updateAssetDetail('propertyLocality', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                />
              </div>
            </>
          )}

          {assetCategory === 'vehicle' && (
            <>
              <div>
                <label
                  htmlFor={`vehicleType-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Vehicle Type
                </label>
                <select
                  id={`vehicleType-${source}`}
                  value={assetDetails.vehicleType}
                  onChange={(e) => updateAssetDetail('vehicleType', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                >
                  <option value="">Select vehicle type</option>
                  <option value="Private Car / SUV">Private Car / SUV</option>
                  <option value="Commercial Vehicle">Commercial Vehicle</option>
                  <option value="Other Eligible Vehicle">Other Eligible Vehicle</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`vehicleMakeModel-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Make &amp; Model (Optional)
                </label>
                <input
                  id={`vehicleMakeModel-${source}`}
                  type="text"
                  maxLength={50}
                  placeholder="e.g., Hyundai Creta"
                  value={assetDetails.vehicleMakeModel}
                  onChange={(e) => updateAssetDetail('vehicleMakeModel', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                />
              </div>
              <div>
                <label
                  htmlFor={`vehicleYear-${source}`}
                  className="block text-xs font-medium text-[#202A36] mb-1.5"
                >
                  Year / Reg. City
                </label>
                <input
                  id={`vehicleYear-${source}`}
                  type="text"
                  maxLength={40}
                  placeholder="e.g., 2021, Pune"
                  value={assetDetails.vehicleYear}
                  onChange={(e) => updateAssetDetail('vehicleYear', e.target.value)}
                  className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
                />
              </div>
            </>
          )}

          {assetCategory === 'other' && (
            <div className="sm:col-span-3">
              <label
                htmlFor={`otherAssetDescription-${source}`}
                className="block text-xs font-medium text-[#202A36] mb-1.5"
              >
                Brief Asset Description (Do not include ID or account numbers)
              </label>
              <input
                id={`otherAssetDescription-${source}`}
                type="text"
                maxLength={120}
                placeholder="Briefly describe the eligible asset you wish to discuss"
                value={assetDetails.otherAssetDescription}
                onChange={(e) => updateAssetDetail('otherAssetDescription', e.target.value)}
                className={`${inputBase} border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white`}
              />
            </div>
          )}
        </div>
      </fieldset>

      {/* Step 2: Core Customer Contact & Financing Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`fullName-${source}`}
            className="block text-sm font-medium text-[#202A36] mb-1.5"
          >
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id={`fullName-${source}`}
            name="fullName"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`${inputBase} ${
              fieldErrors.fullName
                ? 'border-red-500'
                : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
            }`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`mobileNumber-${source}`}
            className="block text-sm font-medium text-[#202A36] mb-1.5"
          >
            Mobile Number (India) <span className="text-red-700">*</span>
          </label>
          <input
            id={`mobileNumber-${source}`}
            name="mobileNumber"
            type="tel"
            inputMode="numeric"
            required
            maxLength={16}
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={form.mobileNumber}
            onChange={(e) => updateField('mobileNumber', e.target.value)}
            aria-invalid={Boolean(fieldErrors.mobileNumber)}
            className={`${inputBase} tabular-nums ${
              fieldErrors.mobileNumber
                ? 'border-red-500'
                : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
            }`}
          />
          {fieldErrors.mobileNumber && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.mobileNumber}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`city-${source}`}
            className="block text-sm font-medium text-[#202A36] mb-1.5"
          >
            City <span className="text-red-700">*</span>
          </label>
          <input
            id={`city-${source}`}
            name="city"
            type="text"
            required
            maxLength={80}
            autoComplete="address-level2"
            placeholder="e.g., Pune"
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            aria-invalid={Boolean(fieldErrors.city)}
            className={`${inputBase} ${
              fieldErrors.city
                ? 'border-red-500'
                : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
            }`}
          />
          {fieldErrors.city && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.city}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`requiredAmount-${source}`}
            className="block text-sm font-medium text-[#202A36] mb-1.5"
          >
            Approximate Financing Requirement <span className="text-red-700">*</span>
          </label>
          <input
            id={`requiredAmount-${source}`}
            name="requiredAmount"
            type="text"
            required
            maxLength={40}
            placeholder="e.g., ₹2,00,000"
            value={form.requiredAmount}
            onChange={(e) => updateField('requiredAmount', e.target.value)}
            aria-invalid={Boolean(fieldErrors.requiredAmount)}
            className={`${inputBase} tabular-nums ${
              fieldErrors.requiredAmount
                ? 'border-red-500'
                : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
            }`}
          />
          {fieldErrors.requiredAmount && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.requiredAmount}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`email-${source}`}
            className="block text-sm font-medium text-[#202A36] mb-1.5"
          >
            Email Address <span className="text-[#747C86] font-normal">(Optional)</span>
          </label>
          <input
            id={`email-${source}`}
            name="email"
            type="email"
            maxLength={120}
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={`${inputBase} ${
              fieldErrors.email
                ? 'border-red-500'
                : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`preferredContact-${source}`}
            className="block text-sm font-medium text-[#202A36] mb-1.5"
          >
            Preferred Contact Method <span className="text-red-700">*</span>
          </label>
          <select
            id={`preferredContact-${source}`}
            name="preferredContact"
            required
            value={form.preferredContact}
            onChange={(e) => updateField('preferredContact', e.target.value)}
            aria-invalid={Boolean(fieldErrors.preferredContact)}
            className={`${inputBase} ${
              fieldErrors.preferredContact
                ? 'border-red-500'
                : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
            }`}
          >
            {PREFERRED_CONTACT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
          {fieldErrors.preferredContact && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.preferredContact}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`message-${source}`}
          className="block text-sm font-medium text-[#202A36] mb-1.5"
        >
          Additional Notes <span className="text-[#747C86] font-normal">(Optional)</span>
        </label>
        <textarea
          id={`message-${source}`}
          name="message"
          rows={compact ? 3 : 4}
          maxLength={700}
          placeholder="Preferred call time or brief notes (do not share Aadhaar, PAN, or bank details)"
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          className={`${inputBase} resize-y ${
            fieldErrors.message
              ? 'border-red-500'
              : 'border-[#DDD6C8] focus:border-[#0B1628] focus:bg-white'
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-red-700">{fieldErrors.message}</p>
        )}
      </div>

      <div className="mt-6 pt-5 border-t border-[#F0ECE4]">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="consentAccepted"
            checked={form.consentAccepted}
            onChange={(e) => updateField('consentAccepted', e.target.checked)}
            aria-invalid={Boolean(fieldErrors.consentAccepted)}
            className="mt-1 w-4 h-4 accent-[#0B1628] shrink-0 cursor-pointer"
          />
          <span className="text-xs text-[#747C86] leading-relaxed">
            I authorize SG FINANCE to contact me via phone or WhatsApp regarding this enquiry and consent to the processing of my submitted details in accordance with the{' '}
            <Link
              to="/privacy-policy"
              className="text-[#0B1628] underline underline-offset-2 hover:text-[#B99752]"
            >
              Privacy Policy
            </Link>
            . I understand that submitting an enquiry does not guarantee loan approval.
          </span>
        </label>
        {fieldErrors.consentAccepted && (
          <p className="mt-1.5 text-xs text-red-700">{fieldErrors.consentAccepted}</p>
        )}
      </div>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#0B1628] text-white hover:bg-[#101F35] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
          {!submitting && <ArrowRight className="w-4 h-4 text-[#D4BC85]" aria-hidden="true" />}
        </button>
        <p className="text-xs text-[#747C86]">
          No sensitive ID uploads required · Confidential handling
        </p>
      </div>
    </form>
  );
}
