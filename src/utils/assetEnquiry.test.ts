import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASSET_CATEGORY_OPTIONS,
  EMPTY_ASSET_DETAILS,
  buildAssetSummaryLine,
  composeEnquiryMessageWithAsset,
  mapAssetCategoryToRequirement,
  parseAssetCategoryParam,
} from './assetEnquiry.ts';
import { REQUIREMENT_TYPES } from '../types/site.ts';

test('every asset category maps to an exact Firestore-allowed requirementType', () => {
  for (const option of ASSET_CATEGORY_OPTIONS) {
    const mapped = mapAssetCategoryToRequirement(option.id);
    assert.ok(
      (REQUIREMENT_TYPES as readonly string[]).includes(mapped),
      `Mapped type "${mapped}" for "${option.id}" must be in REQUIREMENT_TYPES`
    );
  }
});

test('parseAssetCategoryParam normalizes valid query params and rejects invalid ones', () => {
  assert.equal(parseAssetCategoryParam('gold'), 'gold');
  assert.equal(parseAssetCategoryParam(' Property '), 'property');
  assert.equal(parseAssetCategoryParam('VEHICLE'), 'vehicle');
  assert.equal(parseAssetCategoryParam('crypto'), null);
  assert.equal(parseAssetCategoryParam(''), null);
  assert.equal(parseAssetCategoryParam(null), null);
});

test('buildAssetSummaryLine generates concise structured labels per category', () => {
  const goldLine = buildAssetSummaryLine('gold', {
    ...EMPTY_ASSET_DETAILS,
    goldItemType: 'Jewellery / Ornaments',
    goldApproxWeight: '50 grams',
    goldPurity: '22K',
  });
  assert.equal(
    goldLine,
    '[Asset: Gold | Item: Jewellery / Ornaments | Est. Weight: 50 grams | Purity: 22K]'
  );

  const propLine = buildAssetSummaryLine('property', {
    ...EMPTY_ASSET_DETAILS,
    propertyType: 'Residential Flat',
    propertyOwnership: 'Sole Owner',
    propertyLocality: 'Kothrud, Pune',
  });
  assert.equal(
    propLine,
    '[Asset: Property | Type: Residential Flat | Ownership: Sole Owner | Area: Kothrud, Pune]'
  );

  const vehicleLine = buildAssetSummaryLine('vehicle', {
    ...EMPTY_ASSET_DETAILS,
    vehicleType: 'Private Car',
    vehicleMakeModel: 'Honda City',
    vehicleYear: '2021',
    vehicleRegistrationCity: 'Pune',
  });
  assert.equal(
    vehicleLine,
    '[Asset: Vehicle | Type: Private Car | Make/Model: Honda City | Year: 2021 | Reg. City: Pune]'
  );
});

test('composeEnquiryMessageWithAsset sanitizes brackets and enforces 1000 char ceiling', () => {
  const longMessage = 'a'.repeat(1200);
  const composed = composeEnquiryMessageWithAsset(
    'other',
    {
      ...EMPTY_ASSET_DETAILS,
      otherAssetDescription: 'FD [script]\nreceipt',
    },
    longMessage
  );
  assert.ok(composed.length <= 1000);
  assert.match(composed, /^\[Asset: Other Eligible Asset \| Details: FD script receipt\]/);
});
