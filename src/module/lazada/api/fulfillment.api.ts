import { LAZADA_PATH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';

const BATCH_LIMIT = 20;

function assertBatch<T>(items: T[] | undefined, name: string, max = BATCH_LIMIT) {
  if (!items || !Array.isArray(items) || items.length === 0) {
    throw new Error(`${name} is required`);
  }
  if (items.length > max) {
    throw new Error(`${name} allows max ${max} items per request`);
  }
}

export interface LazadaPackOrderItem {
  order_id: string | number;
  order_item_list: Array<string | number>;
  delivery_type?: string;
  shipment_provider_code?: string;
  shipping_allocate_type?: string;
  [key: string]: any;
}

export interface LazadaPackReq {
  pack_order_list: LazadaPackOrderItem[];
  [key: string]: any;
}

/**
 * Pack order items. Batch size is limited to 20 orders.
 * `packReq` is sent as JSON in the `packReq` form field.
 */
export function packOrder(config: LazadaConfig, packReq: LazadaPackReq): Promise<any> {
  assertBatch(packReq?.pack_order_list, 'pack_order_list');
  return callLazadaApi(config, 'POST', LAZADA_PATH.FULFILL_PACK, { packReq });
}

export function recreatePackage(
  config: LazadaConfig,
  rePackReq: { packages: Array<{ package_id: string }>; [key: string]: any },
): Promise<any> {
  assertBatch(rePackReq?.packages, 'packages');
  return callLazadaApi(config, 'POST', LAZADA_PATH.RECREATE_PACKAGE, { rePackReq });
}

export function readyToShip(
  config: LazadaConfig,
  readyToShipReq: { packages: Array<{ package_id: string }>; [key: string]: any },
): Promise<any> {
  assertBatch(readyToShipReq?.packages, 'packages');
  return callLazadaApi(config, 'POST', LAZADA_PATH.READY_TO_SHIP, { readyToShipReq });
}

export function printAWB(
  config: LazadaConfig,
  getDocumentReq: {
    doc_type: 'PDF' | 'HTML' | string;
    packages: Array<{ package_id: string }>;
    print_item_list?: boolean;
    [key: string]: any;
  },
): Promise<any> {
  assertBatch(getDocumentReq?.packages, 'packages');
  return callLazadaApi(config, 'POST', LAZADA_PATH.SHIPPING_LABEL_V2, { getDocumentReq });
}

/** Legacy single AWB endpoint `/order/document/awb/pdf/get`. */
export function printAWBV1(
  config: LazadaConfig,
  payload: { order_id: string | number; package_id: string },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.SHIPPING_LABEL_GET, payload);
}

export function getShipmentProviders(
  config: LazadaConfig,
  getShipmentProvidersReq: {
    orders: Array<{ order_id: string | number; order_item_ids: Array<string | number> }>;
  },
): Promise<any> {
  assertBatch(getShipmentProvidersReq?.orders, 'orders');
  return callLazadaApi(config, 'GET', LAZADA_PATH.SHIPMENT_PROVIDERS, { getShipmentProvidersReq });
}

export function confirmDeliveryForDBS(
  config: LazadaConfig,
  dbsDeliveryReq: { packages: Array<{ package_id: string }> },
): Promise<any> {
  assertBatch(dbsDeliveryReq?.packages, 'packages');
  return callLazadaApi(config, 'POST', LAZADA_PATH.CONFIRM_DELIVERY_DBS, { dbsDeliveryReq });
}

export function failedDeliveryForDBS(
  config: LazadaConfig,
  dbsFailedDeliveryReq: { packages: Array<{ package_id: string }> },
): Promise<any> {
  assertBatch(dbsFailedDeliveryReq?.packages, 'packages');
  return callLazadaApi(config, 'POST', LAZADA_PATH.FAILED_DELIVERY_DBS, { dbsFailedDeliveryReq });
}

export function deliverDigital(
  config: LazadaConfig,
  digitalDeliveryReq: {
    orders: Array<{ order_id: string | number; order_item_list: Array<string | number> }>;
  },
): Promise<any> {
  assertBatch(digitalDeliveryReq?.orders, 'orders');
  return callLazadaApi(config, 'POST', LAZADA_PATH.DELIVER_DIGITAL, { digitalDeliveryReq });
}

export function packageStatusUpdateForDBS(
  config: LazadaConfig,
  payload: {
    trackingNumber: string;
    source: string;
    tag: string;
    trackInfo: Record<string, any>;
    carrierCode?: string;
    [key: string]: any;
  },
): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.PACKAGE_STATUS_UPDATE_DBS, payload);
}
