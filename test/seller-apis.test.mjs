import test from 'node:test';
import assert from 'node:assert/strict';

import { ShopeeModule, TiktokModule } from '../dist/app.js';

const shopeeConfig = {
  partnerId: 100001,
  partnerKey: 'test-partner-key',
  shopId: 200002,
  accessToken: 'test-access-token',
  refreshToken: 'test-refresh-token',
};

const tiktokConfig = {
  appKey: 'test-app-key',
  appSecret: 'test-app-secret',
  shopId: '300003',
  shopCipher: 'test-cipher',
  accessToken: 'test-tts-token',
  refreshToken: 'test-tts-refresh',
  accessTokenExpire: 0,
  refreshTokenExipre: 0,
};

test('ShopeeModule exposes all new seller and fulfillment APIs', () => {
  const shopee = new ShopeeModule(shopeeConfig);

  const expectedMethods = [
    'getOrdersV2',
    'getPackageNumberDetail',
    'searchPackageList',
    'cancelOrder',
    'handleBuyerCancellation',
    'getTrackingInfo',
    'getMassTrackingNumber',
    'getAddressList',
    'getModelList',
    'getEscrowDetail',
    'updateStock',
    'updatePrice',
  ];

  for (const method of expectedMethods) {
    assert.equal(typeof shopee[method], 'function', `Missing ShopeeModule.${method}`);
  }
});

test('ShopeeModule new APIs validate required arguments', async () => {
  const shopee = new ShopeeModule(shopeeConfig);

  await assert.rejects(() => shopee.cancelOrder('', 'OUT_OF_STOCK', []), /orderSn and cancelReason/);
  await assert.rejects(() => shopee.handleBuyerCancellation('', 'ACCEPT'), /orderSn is required/);
  await assert.rejects(() => shopee.getTrackingInfo(''), /orderNumber is required/);
  await assert.rejects(() => shopee.getEscrowDetail(''), /orderSn is required/);
});

test('TiktokModule exposes all new seller and fulfillment APIs', () => {
  const tiktok = new TiktokModule(tiktokConfig);

  const expectedMethods = [
    'getOrderTracking',
    'updateInventory',
    'updatePrices',
    'cancelOrder',
    'approveCancellation',
    'rejectCancellation',
    'approveReturn',
    'rejectReturn',
    'getOrderStatementTransactions',
  ];

  for (const method of expectedMethods) {
    assert.equal(typeof tiktok[method], 'function', `Missing TiktokModule.${method}`);
  }
});

test('TiktokModule new APIs validate required arguments', async () => {
  const tiktok = new TiktokModule(tiktokConfig);

  await assert.rejects(() => tiktok.getOrderTracking(''), /orderId is required/);
  await assert.rejects(() => tiktok.updateInventory('', []), /productId and skus are required/);
  await assert.rejects(() => tiktok.updatePrices('', []), /productId and skus are required/);
  await assert.rejects(() => tiktok.cancelOrder({ order_id: '', cancel_reason_key: '' }), /order_id and cancel_reason_key/);
  await assert.rejects(() => tiktok.approveCancellation(''), /cancelId is required/);
  await assert.rejects(() => tiktok.rejectCancellation('', { reject_reason_key: '' }), /cancelId and reject_reason_key/);
  await assert.rejects(() => tiktok.approveReturn('', { decision: 'APPROVE_REFUND' }), /returnId and decision/);
  await assert.rejects(
    () => tiktok.rejectReturn('', { decision: 'REJECT_REFUND', reject_reason_key: '' }),
    /returnId, decision and reject_reason_key/,
  );
  await assert.rejects(() => tiktok.getOrderStatementTransactions(''), /orderId is required/);
});
