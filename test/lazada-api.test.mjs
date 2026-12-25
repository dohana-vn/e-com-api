import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const axios = require('axios');
import {
  LazadaModule,
  LazadaApiError,
  createSignature,
  resolveEndPoint,
  formatLazadaDate,
} from '../dist/app.js';

const config = {
  appKey: '123456',
  appSecret: 'helloworld',
  countryCode: 'vn',
  appAccessToken: 'test',
  refreshToken: 'refresh',
};

test('Lazada signature matches the official documentation vector', () => {
  const sign = createSignature(
    '/order/get',
    {
      access_token: 'test',
      app_key: '123456',
      order_id: '1234',
      sign_method: 'sha256',
      timestamp: '1517820392000',
    },
    'helloworld',
  );
  assert.equal(sign, '4190D32361CFB9581350222F345CB77F3B19F0E31D162316848A2C1FFD5FAB4A');
});

test('Lazada regional endpoint routing and auth host', () => {
  assert.equal(resolveEndPoint({ ...config, countryCode: 'vn' }, '/orders/get'), 'https://api.lazada.vn/rest');
  assert.equal(resolveEndPoint({ ...config, countryCode: 'sg' }, '/orders/get'), 'https://api.lazada.sg/rest');
  assert.equal(resolveEndPoint({ ...config, countryCode: 'my' }, '/orders/get'), 'https://api.lazada.com.my/rest');
  assert.equal(
    resolveEndPoint({ ...config, countryCode: 'vn' }, '/auth/token/refresh'),
    'https://auth.lazada.com/rest',
  );
  assert.equal(
    resolveEndPoint({ ...config, countryCode: 'vn' }, '/auth/token/create'),
    'https://auth.lazada.com/rest',
  );
});

test('LazadaApiError classifies rate limits, order query limits and auth errors', () => {
  const rate = new LazadaApiError({ code: '901', message: 'too frequent' });
  assert.equal(rate.isRateLimit, true);
  assert.equal(rate.isRetryable, true);

  const apiCallLimit = new LazadaApiError({ code: 'ApiCallLimit', message: 'api limit' });
  assert.equal(apiCallLimit.isRateLimit, true);

  const orderLimit = new LazadaApiError({
    code: '6',
    message: 'E1009: Query limit exceeded for seller 1 and order 2',
  });
  assert.equal(orderLimit.isOrderQueryLimit, true);
  assert.equal(orderLimit.isRateLimit, true);

  const auth = new LazadaApiError({ code: 'IllegalAccessToken', message: 'invalid' });
  assert.equal(auth.isAuthError, true);

  const refresh = new LazadaApiError({ code: 'IllegalRefreshToken', message: 'expired' });
  assert.equal(refresh.isRefreshTokenError, true);
  assert.equal(refresh.isAuthError, false);

  const business = new LazadaApiError({ code: '16', message: 'Invalid Order ID' });
  assert.equal(business.isBusinessError, true);
  assert.equal(business.isRetryable, false);
});

test('Lazada GET orders uses regional host and parameters', async () => {
  const originalAdapter = axios.defaults.adapter;
  const calls = [];
  axios.defaults.adapter = async (requestConfig) => {
    calls.push(requestConfig);
    return {
      data: { code: '0', data: { orders: [], count: 0, countTotal: 0 } },
      status: 200,
      statusText: 'OK',
      headers: {},
      config: requestConfig,
    };
  };
  try {
    const client = new LazadaModule({ ...config, countryCode: 'vn' });
    await client.getOrders({
      update_after: '2026-01-01T00:00:00+00:00',
      limit: 100,
      offset: 0,
      sort_by: 'updated_at',
      sort_direction: 'ASC',
    });
    assert.equal(calls.length, 1);
    const url = new URL(calls[0].url);
    assert.equal(url.origin + url.pathname, 'https://api.lazada.vn/rest/orders/get');
    assert.equal(url.searchParams.get('limit'), '100');
    assert.equal(url.searchParams.get('update_after'), '2026-01-01T00:00:00+00:00');
    assert.ok(url.searchParams.get('sign'));
    assert.equal(calls[0].method, 'get');
  } finally {
    axios.defaults.adapter = originalAdapter;
  }
});

test('Lazada POST uses form-urlencoded body and auth params in query', async () => {
  const originalAdapter = axios.defaults.adapter;
  const calls = [];
  axios.defaults.adapter = async (requestConfig) => {
    calls.push(requestConfig);
    return {
      data: { code: '0', result: { success: true } },
      status: 200,
      statusText: 'OK',
      headers: {},
      config: requestConfig,
    };
  };
  try {
    const client = new LazadaModule({ ...config, countryCode: 'vn' });
    await client.packOrder({
      pack_order_list: [
        { order_id: 1, order_item_list: [11], delivery_type: 'dropship', shipping_allocate_type: 'TFS' },
      ],
    });
    assert.equal(calls.length, 1);
    const url = new URL(calls[0].url);
    assert.equal(url.origin + url.pathname, 'https://api.lazada.vn/rest/order/fulfill/pack');
    assert.ok(url.searchParams.get('app_key'));
    assert.ok(url.searchParams.get('sign'));
    assert.equal(url.searchParams.get('packReq'), null);
    assert.equal(calls[0].method, 'post');
    assert.match(calls[0].headers['Content-Type'], /application\/x-www-form-urlencoded/);
    const body = new URLSearchParams(calls[0].data);
    assert.deepEqual(JSON.parse(body.get('packReq')), {
      pack_order_list: [
        { order_id: 1, order_item_list: [11], delivery_type: 'dropship', shipping_allocate_type: 'TFS' },
      ],
    });
  } finally {
    axios.defaults.adapter = originalAdapter;
  }
});

test('Lazada refresh token hits auth host and surfaces API errors', async () => {
  const originalAdapter = axios.defaults.adapter;
  const calls = [];
  axios.defaults.adapter = async (requestConfig) => {
    calls.push(requestConfig);
    return {
      data: { code: 'IllegalRefreshToken', message: 'The specified refresh token is invalid or expired' },
      status: 200,
      statusText: 'OK',
      headers: {},
      config: requestConfig,
    };
  };
  try {
    const client = new LazadaModule({ ...config });
    await assert.rejects(
      () => client.refreshTokenLazada(),
      (err) => err instanceof LazadaApiError && err.code === 'IllegalRefreshToken' && err.isRefreshTokenError,
    );
    assert.equal(calls.length, 1);
    const url = new URL(calls[0].url);
    assert.equal(url.origin + url.pathname, 'https://auth.lazada.com/rest/auth/token/refresh');
    assert.equal(url.searchParams.get('refresh_token'), 'refresh');
    assert.equal(url.searchParams.get('access_token'), null);
  } finally {
    axios.defaults.adapter = originalAdapter;
  }
});

test('LazadaModule exposes the full Lazada API surface', () => {
  const client = new LazadaModule(config);
  for (const method of [
    'getOrders',
    'getOrder',
    'getOrderItems',
    'getMultipleOrderItems',
    'getDocument',
    'setInvoiceNumber',
    'cancelOrder',
    'orderCancelValidate',
    'packOrder',
    'recreatePackage',
    'readyToShip',
    'printAWB',
    'getShipmentProviders',
    'traceOrder',
    'confirmDeliveryForDBS',
    'failedDeliveryForDBS',
    'deliverDigital',
    'getReverseOrdersForSeller',
    'getReverseOrderDetail',
    'getReverseOrderHistoryList',
    'getReverseOrderReasonList',
    'reverseOrderReturnUpdate',
    'initReverseOrderCancel',
    'initReverseOrderCancelDecide',
    'reverseOrderOnlyRefundDecide',
    'getPayoutStatus',
    'queryTransactionDetails',
    'queryAccountTransactions',
    'queryLogisticsFeeDetail',
    'getProducts',
    'getProductsPage',
    'getProductItem',
    'updatePriceQuantity',
    'updateProduct',
    'removeProduct',
    'deactivateProduct',
    'getQcStatus',
    'getSellerItemLimit',
    'getSeller',
    'getWarehouseBySellerId',
    'queryWarehouseDetailInfoBySellerId',
    'getPickUpStoreList',
  ]) {
    assert.equal(typeof client[method], 'function', `missing LazadaModule.${method}`);
  }
});

test('Lazada batch validation and date formatting', async () => {
  const client = new LazadaModule(config);
  await assert.rejects(() => client.getMultipleOrderItems(Array.from({ length: 51 }, (_, i) => i + 1)), /max 50/);
  await assert.rejects(() => client.packOrder({ pack_order_list: Array.from({ length: 21 }, () => ({ order_id: 1, order_item_list: [1] })) }), /max 20/);
  await assert.rejects(() => client.readyToShip({ packages: Array.from({ length: 21 }, () => ({ package_id: '1' })) }), /max 20/);
  assert.equal(formatLazadaDate(new Date('2026-01-02T03:04:05.678Z')), '2026-01-02T03:04:05+00:00');
});
