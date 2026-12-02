import axios from 'axios';
import { SHOPEE_END_POINT, SHOPEE_PATH } from '../common/constant';
import { ShopeeConfig } from '../dto/request/config.request';
import * as ShopeeHelper from '../common/helper';
import { ShopeeResponseOrderDetail } from '../dto/response/order.response';

/**
 * Get orders
 * @param beforeMinutes
 * @param config
 * @returns
 */
export async function getOrders(beforeMinutes: number, config: ShopeeConfig) {
  let cursor = '';
  const orderList: string[] = [];
  let hasMoreData = true;
  const timeFrom = ShopeeHelper.getTimestampMinutesAgo(beforeMinutes);

  while (hasMoreData) {
    const timestamp = ShopeeHelper.getTimestampNow();
    const signature = ShopeeHelper.signRequest(SHOPEE_PATH.ORDER_LIST, config, timestamp);
    const commonParams = ShopeeHelper.buildCommonParameters(config, signature, timestamp, timeFrom, cursor);

    const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.ORDER_LIST}${commonParams}`;
    const res = await axios.get(url);
    if (!res.data?.response?.order_list?.length) break;
    orderList.push(...res.data.response.order_list);

    cursor = res.data.response.next_cursor;
    hasMoreData = res.data.response.more;
  }

  return orderList.map((item: any) => item.order_sn);
}

export async function getOrdersV2(
  config: ShopeeConfig,
  timeFrom: number,
  timeTo: number,
) {
  let cursor = '';
  const orderList: string[] = [];
  let hasMoreData = true;

  while (hasMoreData) {
    const timestamp = ShopeeHelper.getTimestampNow();

    const signature = ShopeeHelper.signRequest(
      SHOPEE_PATH.ORDER_LIST,
      config,
      timestamp,
    );

    const commonParams = ShopeeHelper.buildCommonParametersWithTimeRange(
      config,
      signature,
      timestamp,
      timeFrom,
      cursor,
      timeTo,
    );

    const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.ORDER_LIST}${commonParams}`;

    const res = await axios.get(url);

    if (!res.data?.response?.order_list?.length) break;

    orderList.push(...res.data.response.order_list);

    cursor = res.data.response.next_cursor;
    hasMoreData = res.data.response.more;
  }

  return orderList.map((item: any) => item.order_sn);
}

/**
 *
 * @param orderNumber
 * @param config
 * @returns
 */
export async function getOrderDetail(orderNumber: string, config: ShopeeConfig): Promise<ShopeeResponseOrderDetail> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const optionalField = ShopeeHelper.optionalField();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.ORDER_DETAIL, config, timestamp);
  // const commonParam = `${ShopeeHelper.commonParameter(config, signature, timestamp)}&order_sn_list=${orderNumber}&response_optional_fields=${optionalField.join(',')}`;
  const additionalParams = {
    order_sn_list: orderNumber,
    response_optional_fields: optionalField.join(','),
  };

  const commonParam = ShopeeHelper.buildCommonParams(config, signature, timestamp, additionalParams);
  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.ORDER_DETAIL}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

export async function getOrderDetails(
  orderSns: string[],
  config: ShopeeConfig,
): Promise<any> {
  if (!orderSns.length) {
    throw new Error('orderSns is empty');
  }

  if (orderSns.length > 50) {
    throw new Error('Shopee only allows max 50 order_sn per request');
  }

  const timestamp = ShopeeHelper.getTimestampNow();
  const optionalField = ShopeeHelper.optionalField();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.ORDER_DETAIL,
    config,
    timestamp,
  );

  const additionalParams = {
    order_sn_list: orderSns.join(','),
    response_optional_fields: optionalField.join(','),
  };

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
    additionalParams,
  );

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.ORDER_DETAIL}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

/**
 * Get package detail by package number list
 * @param packageNumbers
 * @param config
 * @returns
 */
export async function getPackageNumberDetail(
  packageNumbers: string[],
  config: ShopeeConfig,
): Promise<any> {
  if (!packageNumbers.length) {
    throw new Error('packageNumbers is empty');
  }

  if (packageNumbers.length > 50) {
    throw new Error('Shopee only allows max 50 package_number per request');
  }

  const timestamp = ShopeeHelper.getTimestampNow();

  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.PACKAGE_DETAIL,
    config,
    timestamp,
  );

  const additionalParams = {
    package_number_list: packageNumbers.join(','),
  };

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
    additionalParams,
  );

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.PACKAGE_DETAIL}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

export async function searchPackageList(
  config: ShopeeConfig,
  body: any,
): Promise<any> {
  const timestamp = ShopeeHelper.getTimestampNow();

  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.SEARCH_PACKAGE_LIST, 
    config,
    timestamp,
  );

  const commonParams = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.SEARCH_PACKAGE_LIST}${commonParams}`;

  const res = await axios.post(url, body, {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return res.data;
}

/**
 * Cancel an order from the seller side.
 * @param orderSn - Shopee order serial number.
 * @param cancelReason - Cancel reason code (e.g. OUT_OF_STOCK, UNDELIVERABLE_AREA).
 * @param itemList - List of items/models to cancel (required for OUT_OF_STOCK).
 * @param config - Shopee API configuration.
 */
export async function cancelOrder(
  orderSn: string,
  cancelReason: string,
  itemList: Array<{ item_id: number; model_id: number }>,
  config: ShopeeConfig,
): Promise<any> {
  if (!orderSn || !cancelReason) {
    throw new Error('orderSn and cancelReason are required');
  }

  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.CANCEL_ORDER, config, timestamp);
  const commonParams = ShopeeHelper.buildCommonParams(config, signature, timestamp);
  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.CANCEL_ORDER}${commonParams}`;

  const body = {
    order_sn: orderSn,
    cancel_reason: cancelReason,
    item_list: itemList,
  };

  return ShopeeHelper.httpPost(url, body, config);
}

/**
 * Accept or reject a buyer's cancellation request when order is in IN_CANCEL status.
 * @param orderSn - Shopee order serial number.
 * @param operation - 'ACCEPT' or 'REJECT'.
 * @param config - Shopee API configuration.
 */
export async function handleBuyerCancellation(
  orderSn: string,
  operation: 'ACCEPT' | 'REJECT',
  config: ShopeeConfig,
): Promise<any> {
  if (!orderSn) {
    throw new Error('orderSn is required');
  }

  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.HANDLE_BUYER_CANCELLATION, config, timestamp);
  const commonParams = ShopeeHelper.buildCommonParams(config, signature, timestamp);
  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.HANDLE_BUYER_CANCELLATION}${commonParams}`;

  const body = {
    order_sn: orderSn,
    operation,
  };

  return ShopeeHelper.httpPost(url, body, config);
}