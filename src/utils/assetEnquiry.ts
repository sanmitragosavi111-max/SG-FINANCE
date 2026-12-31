import { REQUIREMENT_TYPES } from '../types/site.ts';
import type { EnquiryRequirementType } from '../types/site.ts';
import type { AssetCategoryId } from '../config/lendingProducts.ts';

export interface AssetCategoryOption {
  id: AssetCategoryId;
  label: string;
  shortLabel: string;
  hint: string;
  mappedRequirementType: EnquiryRequirementType;
}

export const ASSET_CATEGORY_OPTIONS: AssetCategoryOption[] = [
  {
    id: 'gold',
    label: 'Gold',
    shortLabel: 'Gold',
    hint: 'Jewellery, ornaments, or eligible bullion (physical pledge)',
    mappedRequirementType: 'Loan Against Eligible Pledged Assets',
  },
  {
    id: 'silver',
    label: 'Silver',
    shortLabel: 'Silver',
    hint: 'Bullion bars, coins, or eligible articles (physical pledge)',
    mappedRequirementType: 'Loan Against Eligible Pledged Assets',
  },
  {
    id: 'property',
    label: 'Property',
    shortLabel: 'Property',
    hint: 'Residential, commercial, or plot (registered mortgage / charge)',
    mappedRequirementType: 'Secured Lending Solutions',
  },
  {
    id: 'vehicle',
    label: 'Vehicle',
    shortLabel: 'Vehicle',
    hint: 'Owned car or eligible commercial vehicle (hypothecation)',
    mappedRequirementType: 'Secured Lending Solutions',
  },
  {
    id: 'other',
    label: 'Other Eligible Asset',
    shortLabel: 'Other',
    hint: 'Other eligible secured facility enquiry',
    mappedRequirementType: 'Customer Consultation and Assistance',
  },
];

export interface AssetConditionalDetails {
  goldItemType: string;
  goldApproxWeight: string;
  goldPurity: string;
  silverItemType: string;
  silverApproxWeight: string;
  silverPurity: string;
  propertyType: string;
  propertyOwnership: string;
  propertyLocality: string;
  vehicleType: string;
  vehicleMakeModel: string;
  vehicleYear: string;
  vehicleRegistrationCity: string;
  otherAssetDescription: string;
}

export const EMPTY_ASSET_DETAILS: AssetConditionalDetails = {
  goldItemType: '',
  goldApproxWeight: '',
  goldPurity: '',
  silverItemType: '',
  silverApproxWeight: '',
  silverPurity: '',
  propertyType: '',
  propertyOwnership: '',
  propertyLocality: '',
  vehicleType: '',
  vehicleMakeModel: '',
  vehicleYear: '',
  vehicleRegistrationCity: '',
  otherAssetDescription: '',
};

const VALID_CATEGORY_IDS: readonly string[] = ASSET_CATEGORY_OPTIONS.map((o) => o.id);

export function parseAssetCategoryParam(raw: string | null | undefined): AssetCategoryId | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (VALID_CATEGORY_IDS.includes(normalized)) {
    return normalized as AssetCategoryId;
  }
  return null;
}

export function mapAssetCategoryToRequirement(category: AssetCategoryId): EnquiryRequirementType {
  const match = ASSET_CATEGORY_OPTIONS.find((opt) => opt.id === category);
  return match ? match.mappedRequirementType : REQUIREMENT_TYPES[0];
}

function cleanPart(value: string, maxLen: number): string {
  return value
    .replace(/[\r\n|[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Formats the chosen asset category and its non-empty conditional fields into a
 * concise, human-readable summary prefix compatible with the existing Firestore
 * `enquiries.message` field (max 1000 chars) without modifying Firestore rules
 * or collecting sensitive government IDs/documents.
 */
export function buildAssetSummaryLine(
  category: AssetCategoryId,
  details: AssetConditionalDetails
): string {
  const parts: string[] = [];

  if (category === 'gold') {
    parts.push('Asset: Gold');
    const item = cleanPart(details.goldItemType, 40);
    const weight = cleanPart(details.goldApproxWeight, 30);
    const purity = cleanPart(details.goldPurity, 24);
    if (item) parts.push(`Item: ${item}`);
    if (weight) parts.push(`Est. Weight: ${weight}`);
    if (purity) parts.push(`Purity: ${purity}`);
  } else if (category === 'silver') {
    parts.push('Asset: Silver');
    const item = cleanPart(details.silverItemType, 40);
    const weight = cleanPart(details.silverApproxWeight, 30);
    const purity = cleanPart(details.silverPurity, 24);
    if (item) parts.push(`Item: ${item}`);
    if (weight) parts.push(`Est. Weight: ${weight}`);
    if (purity) parts.push(`Purity: ${purity}`);
  } else if (category === 'property') {
    parts.push('Asset: Property');
    const type = cleanPart(details.propertyType, 40);
    const ownership = cleanPart(details.propertyOwnership, 40);
    const locality = cleanPart(details.propertyLocality, 50);
    if (type) parts.push(`Type: ${type}`);
    if (ownership) parts.push(`Ownership: ${ownership}`);
    if (locality) parts.push(`Area: ${locality}`);
  } else if (category === 'vehicle') {
    parts.push('Asset: Vehicle');
    const type = cleanPart(details.vehicleType, 30);
    const makeModel = cleanPart(details.vehicleMakeModel, 50);
    const year = cleanPart(details.vehicleYear, 10);
    const regCity = cleanPart(details.vehicleRegistrationCity, 40);
    if (type) parts.push(`Type: ${type}`);
    if (makeModel) parts.push(`Make/Model: ${makeModel}`);
    if (year) parts.push(`Year: ${year}`);
    if (regCity) parts.push(`Reg. City: ${regCity}`);
  } else {
    parts.push('Asset: Other Eligible Asset');
    const desc = cleanPart(details.otherAssetDescription, 120);
    if (desc) parts.push(`Details: ${desc}`);
  }

  return `[${parts.join(' | ')}]`;
}

export function composeEnquiryMessageWithAsset(
  category: AssetCategoryId,
  details: AssetConditionalDetails,
  userMessage: string,
  maxLength = 1000
): string {
  const header = buildAssetSummaryLine(category, details);
  const trimmedUser = userMessage.trim();
  if (!trimmedUser) {
    return header.slice(0, maxLength);
  }
  const combined = `${header}\n${trimmedUser}`;
  return combined.length <= maxLength ? combined : combined.slice(0, maxLength);
}
