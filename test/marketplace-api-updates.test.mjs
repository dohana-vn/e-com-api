import test from 'node:test';
import assert from 'node:assert/strict';
import { ShopeeModule, TiktokModule } from '../dist/app.js';

const shopeeConfig = {
  partnerId: 1,
  partnerKey: 'key',
  shopId: '1',
  accessToken: 'token',
  refreshToken: 'refresh',
};

const tiktokConfig = {
  appKey: 'app',
  appSecret: 'secret',
  shopId: 'shop',
  shopCipher: 'cipher',
  accessToken: 'token',
  refreshToken: 'refresh',
};

test('ShopeeModule exposes new live marketplace methods', () => {
  const client = new ShopeeModule(shopeeConfig);
  for (const method of [
    'getOrdersV2',
    'getPackageNumberDetail',
    'getTrackingInfo',
    'getTrackingNumber',
    'getMassTrackingNumber',
    'getAddressList',
    'getShippingDocumentDataInfo',
    'getIncomeStatement',
    'getPayoutDetail',
    'updateItem',
    'getComment',
  ]) {
    assert.equal(typeof client[method], 'function', `missing ShopeeModule.${method}`);
  }
});

test('TiktokModule exposes new live marketplace methods', () => {
  const client = new TiktokModule(tiktokConfig);
  for (const method of [
    'getOrderDetailV2',
    'getOrderTracking',
    'getLogisticsTracking',
    'getWarehouses',
    'getWarehouseDeliveryOptions',
    'getReturnRecords',
    'getRejectReasons',
    'getAccountBalances',
    'getAccountTransactions',
    'updateProduct',
    'partialEditProduct',
    'updateInventory',
    'updatePrice',
    'activeProduct',
    'deactiveProduct',
    'uploadProductImage',
    'getCategoryRules',
  ]) {
    assert.equal(typeof client[method], 'function', `missing TiktokModule.${method}`);
  }
});
