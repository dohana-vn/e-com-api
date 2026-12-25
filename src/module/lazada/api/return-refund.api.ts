import { LAZADA_PATH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';

export interface LazadaReverseOrdersParams {
  page_no: number;
  page_size: number;
  request_type_list?: string[];
  ofc_status_list?: string[];
  reverse_status_list?: string[];
  reverse_order_id?: string | number;
  trade_order_id?: string | number;
  return_to_type?: string;
  dispute_in_progress?: boolean;
  TradeOrderLineCreatedTimeRangeStart?: number;
  TradeOrderLineCreatedTimeRangeEnd?: number;
  ReverseOrderLineTimeRangeStart?: number;
  ReverseOrderLineTimeRangeEnd?: number;
  ReverseOrderLineModifiedTimeRangeStart?: number;
  ReverseOrderLineModifiedTimeRangeEnd?: number;
  QC_Decision?: string;
  [key: string]: any;
}

export function getReverseOrdersForSeller(
  config: LazadaConfig,
  params: LazadaReverseOrdersParams,
): Promise<any> {
  if (!params?.page_no || !params?.page_size) {
    throw new Error('page_no and page_size are required');
  }
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_LIST, params);
}

export function getReverseOrderDetail(
  config: LazadaConfig,
  reverseOrderId: string | number,
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_DETAIL, {
    reverse_order_id: String(reverseOrderId),
  });
}

export function getReverseOrderHistoryList(
  config: LazadaConfig,
  payload: {
    reverse_order_line_id: string | number;
    page_size?: number;
    page_number?: number;
  },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_HISTORY, payload);
}

export function getReverseOrderReasonList(
  config: LazadaConfig,
  reverseOrderLineId: string | number,
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_REASON_LIST, {
    reverse_order_line_id: reverseOrderLineId,
  });
}

export function reverseOrderReturnUpdate(
  config: LazadaConfig,
  payload: {
    action:
      | 'instantRefund'
      | 'agreeReturn'
      | 'refuseReturn'
      | 'agreeRefund'
      | 'refuseRefund'
      | 'confirmDelivery'
      | string;
    reverse_order_id: string | number;
    reverse_order_item_ids: Array<string | number>;
    reason_id?: string | number;
    comment?: string;
    image_info?: Array<{ name?: string; url?: string }>;
    [key: string]: any;
  },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_RETURN_UPDATE, payload);
}

export function initReverseOrderCancel(
  config: LazadaConfig,
  payload: {
    order_id: string | number;
    order_item_id_list: Array<string | number>;
    reason_id: string | number;
  },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_CANCEL_CREATE, payload);
}

export function initReverseOrderCancelDecide(
  config: LazadaConfig,
  payload: {
    reverse_order_id: string | number;
    agree_cancel: boolean;
    reason_code?: string | number;
  },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_CANCEL_DECIDE, payload);
}

export function reverseOrderOnlyRefundDecide(
  config: LazadaConfig,
  payload: {
    action: 'agreeRefund' | 'startDispute' | string;
    reverse_order_id: string | number;
    reverse_order_item_ids: Array<string | number>;
    comment?: string;
    image_info_list?: Array<{ file_name?: string; file_url?: string }>;
    video_info_list?: Array<{ cover_url?: string; video_url?: string }>;
  },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.REVERSE_ONLY_REFUND_DECIDE, payload);
}
