import { LAZADA_PATH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';
import {
  LazadaGetMultipleOrderItemsResponse,
  LazadaGetOrdersResponse,
  LazadaOrder,
  LazadaOrderItem,
} from '../dto/response/order.response';

export interface LazadaGetOrdersParams {
  update_after?: string;
  update_before?: string;
  created_after?: string;
  created_before?: string;
  status?: string;
  sort_by?: 'created_at' | 'updated_at' | string;
  sort_direction?: 'ASC' | 'DESC' | string;
  offset?: number;
  limit?: number;
  [key: string]: any;
}

function formatLazadaDate(date: Date): string {
  return date.toISOString().replace(/\.\d{3}Z$/, '+00:00');
}

/**
 * Get a range of orders. `/orders/get`.
 * Max limit 100, max offset 5000. Either update_after or created_after is mandatory.
 */
export function getOrders(config: LazadaConfig, params: LazadaGetOrdersParams = {}): Promise<LazadaGetOrdersResponse> {
  const payload: Record<string, any> = { ...params };
  if (payload.limit !== undefined && payload.limit !== null) {
    const limit = Number(payload.limit);
    if (!Number.isFinite(limit) || limit < 1 || limit > 100) {
      throw new Error('Lazada getOrders limit must be between 1 and 100');
    }
    payload.limit = Math.floor(limit);
  }
  if (payload.offset !== undefined && payload.offset !== null) {
    payload.offset = Math.max(0, Math.floor(Number(payload.offset) || 0));
  }
  return callLazadaApi<LazadaGetOrdersResponse>(config, 'GET', LAZADA_PATH.ORDERS_GET, payload);
}

/**
 * Get one order. `/order/get`.
 */
export function getOrderById(config: LazadaConfig, orderId: string | number): Promise<any> {
  if (orderId === undefined || orderId === null || orderId === '') {
    throw new Error('orderId is required');
  }
  return callLazadaApi(config, 'GET', LAZADA_PATH.SINGLE_ORDER_GET, {
    order_id: String(orderId),
  });
}

/**
 * Legacy helper: get orders updated since the last day.
 */
export function getOrdersBeforeSomeDay(
  config: LazadaConfig,
  offset = 0,
  limit = 100,
): Promise<LazadaGetOrdersResponse> {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  return getOrders(config, {
    offset,
    limit,
    update_after: formatLazadaDate(oneDayAgo),
    sort_by: 'updated_at',
    sort_direction: 'ASC',
  });
}

/**
 * Get items of a single order. `/order/items/get`.
 * Returns `data` as an array of order item objects.
 */
export function getOrderItems(config: LazadaConfig, orderId: string | number): Promise<{ code: string; data?: LazadaOrderItem[] }> {
  if (orderId === undefined || orderId === null || orderId === '') {
    throw new Error('orderId is required');
  }
  return callLazadaApi(config, 'GET', LAZADA_PATH.SINGLE_ORDER_ITEM_GET, {
    order_id: String(orderId),
  });
}

/**
 * Get items for up to 50 orders in one call. `/orders/items/get`.
 */
export function getMultipleOrderItems(
  config: LazadaConfig,
  orderIds: Array<string | number>,
): Promise<LazadaGetMultipleOrderItemsResponse> {
  if (!Array.isArray(orderIds) || orderIds.length === 0) {
    throw new Error('orderIds is empty');
  }
  if (orderIds.length > 50) {
    throw new Error('Lazada getMultipleOrderItems allows max 50 orders per request');
  }
  const normalized = orderIds.map((id) => (/^\d+$/.test(String(id)) ? Number(id) : String(id)));
  return callLazadaApi(config, 'GET', LAZADA_PATH.ORDERS_ITEMS_GET, {
    order_ids: JSON.stringify(normalized),
  });
}

/**
 * Retrieve order-related documents (invoice / shippingLabel / carrierManifest).
 */
export function getDocument(
  config: LazadaConfig,
  payload: {
    doc_type: 'invoice' | 'shippingLabel' | 'carrierManifest' | string;
    order_item_ids: string | Array<string | number>;
  },
): Promise<any> {
  const orderItemIds = Array.isArray(payload.order_item_ids)
    ? JSON.stringify(payload.order_item_ids.map((id) => String(id)))
    : payload.order_item_ids;
  return callLazadaApi(config, 'GET', LAZADA_PATH.ORDER_DOCUMENT_GET, {
    doc_type: payload.doc_type,
    order_item_ids: orderItemIds,
  });
}

export function setInvoiceNumber(
  config: LazadaConfig,
  payload: { order_item_id: string | number; invoice_number: string },
): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.ORDER_INVOICE_NUMBER_SET, {
    order_item_id: payload.order_item_id,
    invoice_number: payload.invoice_number,
  });
}

/**
 * Cancel order items. `/order/cancel`.
 * Payload typically contains order_item_list (and optional reason / seller note).
 */
export function cancelOrder(config: LazadaConfig, payload: Record<string, any>): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.ORDER_CANCEL, payload);
}

export function orderCancelValidate(
  config: LazadaConfig,
  payload: { order_id: string | number; order_item_id_list: Array<string | number> },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.ORDER_CANCEL_VALIDATE, {
    order_id: String(payload.order_id),
    order_item_id_list: JSON.stringify(payload.order_item_id_list.map((id) => String(id))),
  });
}

export function getFailureReasons(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.ORDER_FAILURE_REASON_GET, payload);
}

export type { LazadaOrder, LazadaOrderItem };
export { formatLazadaDate };
