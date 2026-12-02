import * as ShopeeHelper from '../common/helper';
import { SHOPEE_END_POINT, SHOPEE_PATH } from '../common/constant';
import { ShopeeConfig } from '../dto/request/config.request';
import {
  ShopeeDownloadedFile,
  ShopeeResponseCreateShippingDocument,
  ShopeeResponseGetShippingDocumentParameter,
  ShopeeResponseGetShippingDocumentResult,
  ShopeeResponseLogisticChannelList,
  ShopeeResponseShipOrder,
  ShopeeResponseShippingParameter,
} from '../dto/response/logistic.reponse';
import {
  ShopeeRequestCreateShippingDocument,
  ShopeeRequestDownloadShippingDocument,
  ShopeeRequestGetShippingDocumentParameter,
  ShopeeRequestGetShippingDocumentResult,
  ShopeeRequestShipOrder,
} from '../dto/request/logistic.request';

/**
 *
 * @param region - Region.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeResponseLogisticChannelList>}
 */
export async function getChannelList(
  config: ShopeeConfig,
  region?: string,
): Promise<ShopeeResponseLogisticChannelList> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.CHANNEL_LIST, config, timestamp);

  const additionalParams = region ? { region } : {};
  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
    additionalParams,
  );

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.CHANNEL_LIST}${commonParam}`;
  return ShopeeHelper.httpGet(url, config);
}

/**
 *
 * @param orderNumber - Order number.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeResponseGetCategories>}
 */
export async function shippingParameter(orderNumber: string, config: ShopeeConfig): Promise<ShopeeResponseShippingParameter> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.SHIPPING_PARAMS, config, timestamp);

  const additionalParams = {
    order_sn: orderNumber,
  };
  const commonParam = ShopeeHelper.buildCommonParams(config, signature, timestamp, additionalParams);
  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.SHIPPING_PARAMS}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

/**
 *
 * @param orderNumber - Order number.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeResponseShipOrder>}
 */
export async function shipOrder(
  orderNumber: string,
  addressId: number,
  timeSlot: string,
  config: ShopeeConfig,
): Promise<ShopeeResponseShipOrder> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.SHIP_ORDER, config, timestamp);

  const commonParam = ShopeeHelper.buildCommonParams(config, signature, timestamp);

  const body: ShopeeRequestShipOrder = {
    order_sn: orderNumber,
    pickup: {
      address_id: addressId,
      pickup_time_id: timeSlot,
    },
  };

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.SHIP_ORDER}${commonParam}`;

  return ShopeeHelper.httpPost(url, body, config);
}

/**
 *
 * @param bookingSn - Booking serial number.
 * @param config - Shopee API configuration.
 * @returns {Promise<any>}
 */
export async function getBookingTrackingNumber(
  bookingSn: string,
  config: ShopeeConfig,
): Promise<any> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.GET_BOOKING_TRACKING_NUMBER,
    config,
    timestamp,
  );

  const additionalParams = {
    booking_sn: bookingSn,
  };

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
    additionalParams,
  );

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.GET_BOOKING_TRACKING_NUMBER}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

/**
 *
 * @param orderNumber - Order serial number.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeResponseTrackingNumber>}
 */
export async function getTrackingNumber(
  orderNumber: string,
  config: ShopeeConfig,
): Promise<any> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.GET_TRACKING_NUMBER,
    config,
    timestamp,
  );

  const additionalParams = {
    order_sn: orderNumber.trim(),
    response_optional_fields: 'first_mile_tracking_number',
  };

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
    additionalParams,
  );

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.GET_TRACKING_NUMBER}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

/**
 *
 * @param packageNumbers - List package_number (max 50)
 * @param config - Shopee API configuration.
 * @returns {Promise<any>}
 */
export async function getMassTrackingNumber(
  packageNumbers: string[],
  config: ShopeeConfig,
): Promise<any> {
  const timestamp = ShopeeHelper.getTimestampNow();

  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.GET_MASS_TRACKING_NUMBER,
    config,
    timestamp,
  );

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );

  const body = {
    package_list: packageNumbers.map((pkg) => ({
      package_number: pkg,
    })),
    response_optional_fields: 'first_mile_tracking_number',
  };

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.GET_MASS_TRACKING_NUMBER}${commonParam}`;

  return ShopeeHelper.httpPost(url, body, config);
}

/**
 * Query selectable & suggested shipping document types for up to 50 orders.
 * @param payload - Orders to inspect shipping document parameters.
 * @param config - Shopee API configuration.
 */
export async function getShippingDocumentParameter(
  payload: ShopeeRequestGetShippingDocumentParameter,
  config: ShopeeConfig,
): Promise<ShopeeResponseGetShippingDocumentParameter> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.GET_SHIPPING_DOCUMENT_PARAMETER,
    config,
    timestamp,
  );

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );

  const body: ShopeeRequestGetShippingDocumentParameter = {
    order_list: payload.order_list.map((order) => ({
      order_sn: order.order_sn,
      ...(order.package_number ? { package_number: order.package_number } : {}),
    })),
  };

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.GET_SHIPPING_DOCUMENT_PARAMETER}${commonParam}`;

  return ShopeeHelper.httpPost(url, body, config);
}

/**
 *
 * @param payload - Shipping document task payload.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeResponseCreateShippingDocument>}
 */
export async function createShippingDocument(
  payload: ShopeeRequestCreateShippingDocument,
  config: ShopeeConfig,
): Promise<ShopeeResponseCreateShippingDocument | any> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.CREATE_SHIPPING_DOCUMENTS,
    config,
    timestamp,
  );

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );

  const body: ShopeeRequestCreateShippingDocument = {
    order_list: payload.order_list.map((order) => ({
      order_sn: order.order_sn,
      ...(order.package_number ? { package_number: order.package_number } : {}),
      ...(order.tracking_number ? { tracking_number: order.tracking_number } : {}),
      ...(order.shipping_document_type
        ? { shipping_document_type: order.shipping_document_type }
        : {}),
    })),
  };

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.CREATE_SHIPPING_DOCUMENTS}${commonParam}`;

  return ShopeeHelper.httpPost(url, body, config);
}

/**
 *
 * @param payload - Shipping document task query payload.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeResponseGetShippingDocumentResult>}
 */
export async function getShippingDocumentResult(
  payload: ShopeeRequestGetShippingDocumentResult,
  config: ShopeeConfig,
): Promise<ShopeeResponseGetShippingDocumentResult | any> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.GET_SHIPPING_DOCUMENTS,
    config,
    timestamp,
  );

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );

  const body: ShopeeRequestGetShippingDocumentResult = {
    order_list: payload.order_list.map((order) => ({
      order_sn: order.order_sn,
      ...(order.package_number ? { package_number: order.package_number } : {}),
    })),
    ...(payload.shipping_document_type
      ? { shipping_document_type: payload.shipping_document_type }
      : {}),
  };

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.GET_SHIPPING_DOCUMENTS}${commonParam}`;

  return ShopeeHelper.httpPost(url, body, config);
}

/**
 *
 * @param payload - Shipping document payload.
 * @param config - Shopee API configuration.
 * @returns {Promise<ShopeeDownloadedFile | any>}
 */
export async function downloadShippingDocument(
  payload: ShopeeRequestDownloadShippingDocument,
  config: ShopeeConfig,
): Promise<ShopeeDownloadedFile | any> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(
    SHOPEE_PATH.DOWNLOAD_SHIPPING_DOCUMENT,
    config,
    timestamp,
  );

  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );

  const body: ShopeeRequestDownloadShippingDocument = {
    order_list: payload.order_list.map((order) => ({
      order_sn: order.order_sn,
      ...(order.package_number ? { package_number: order.package_number } : {}),
    })),
    ...(payload.shipping_document_type
      ? { shipping_document_type: payload.shipping_document_type }
      : {}),
  };

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.DOWNLOAD_SHIPPING_DOCUMENT}${commonParam}`;

  return ShopeeHelper.httpPostDownload(url, body, config);
}

/**
 * Get detailed logistics tracking milestones for an order.
 * @param orderNumber - Shopee order_sn.
 * @param config - Shopee API configuration.
 * @param packageNumber - Optional package_number for split orders.
 */
export async function getTrackingInfo(
  orderNumber: string,
  config: ShopeeConfig,
  packageNumber?: string,
): Promise<any> {
  if (!orderNumber) {
    throw new Error('orderNumber is required');
  }

  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.TRACKING_INFO, config, timestamp);
  const additionalParams: Record<string, any> = {
    order_sn: orderNumber,
    ...(packageNumber ? { package_number: packageNumber } : {}),
  };

  const commonParam = ShopeeHelper.buildCommonParams(config, signature, timestamp, additionalParams);
  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.TRACKING_INFO}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}

/**
 * Get seller pickup and return warehouse address list.
 * @param config - Shopee API configuration.
 */
export async function getAddressList(config: ShopeeConfig): Promise<any> {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.ADDRESS_LIST, config, timestamp);
  const commonParam = ShopeeHelper.buildCommonParams(config, signature, timestamp);
  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.ADDRESS_LIST}${commonParam}`;

  return ShopeeHelper.httpGet(url, config);
}
