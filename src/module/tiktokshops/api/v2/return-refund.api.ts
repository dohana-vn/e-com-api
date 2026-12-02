import { TiktokConfig } from '../../dto/request/config.request';
import { TIKTOK_PATH_202309, TIKTOK_PATH_PLACEHOLDER } from '../../common/constant';
import * as TiktokHelper from '../../common/helper';
import { ResponseReturnOrdersDataDto } from '../../dto/response';

/**
 *
 * @param orderNumber The order number.
 * @param config Tiktok API configuration.
 * @returns The response containing the order detail.
 */
export async function searchReturns(returnIds: string[], before: number, params: {page_size: number;page_token?: string}, config: TiktokConfig): Promise<ResponseReturnOrdersDataDto> {
  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter3(config, {page_size: params.page_size, page_token: params.page_token, version: '202309'}, timestamp);

  const body = {
    return_ids: returnIds,
    update_time_ge: before,
  };

  const url = TiktokHelper.genURLWithSignatureV2(TIKTOK_PATH_202309.SEARCH_RETURN, commonParam, config, body);

  const headers = TiktokHelper.getHeaders(config);

  return TiktokHelper.httpPost(url, body, headers);
}

/**
 * List returns updated within an update_time window (no return_ids).
 * Used by reconciliation/cron flows to catch missed webhooks.
 */
export async function searchReturnsByUpdateTime(updateTimeGe: number, updateTimeLt: number, params: {page_size: number;page_token?: string}, config: TiktokConfig): Promise<ResponseReturnOrdersDataDto> {
  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter3(config, {page_size: params.page_size, page_token: params.page_token, version: '202309'}, timestamp);

  const body = {
    update_time_ge: updateTimeGe,
    update_time_lt: updateTimeLt,
  };

  const url = TiktokHelper.genURLWithSignatureV2(TIKTOK_PATH_202309.SEARCH_RETURN, commonParam, config, body);

  const headers = TiktokHelper.getHeaders(config);

  return TiktokHelper.httpPost(url, body, headers);
}

/**
 * Seller-initiated order cancellation (v202309).
 */
export async function cancelOrder(
  payload: {
    order_id: string;
    cancel_reason_key: string;
    order_line_item_ids?: string[];
    skus?: Array<{ sku_id: string; quantity: number }>;
  },
  config: TiktokConfig,
): Promise<any> {
  if (!payload?.order_id || !payload?.cancel_reason_key) {
    throw new Error('Invalid input: order_id and cancel_reason_key are required');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter2(config, timestamp);
  const url = TiktokHelper.genURLWithSignature(
    TIKTOK_PATH_202309.CANCEL_ORDER,
    commonParam,
    config,
    payload,
  );

  const headers = TiktokHelper.getHeaders(config);
  return TiktokHelper.httpPost(url, payload, headers);
}

/**
 * Approve a buyer's order cancellation request (v202309).
 */
export async function approveCancellation(cancelId: string, config: TiktokConfig): Promise<any> {
  if (!cancelId) {
    throw new Error('Invalid input: cancelId is required');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter2(config, timestamp);
  const path = TiktokHelper.replacePlaceholder(
    TIKTOK_PATH_202309.APPROVE_CANCELLATION,
    TIKTOK_PATH_PLACEHOLDER.CANCEL,
    cancelId,
  );

  const body = {};
  const url = TiktokHelper.genURLWithSignature(path, commonParam, config, body);
  const headers = TiktokHelper.getHeaders(config);
  return TiktokHelper.httpPost(url, body, headers);
}

/**
 * Reject a buyer's order cancellation request (v202309).
 */
export async function rejectCancellation(
  cancelId: string,
  payload: { reject_reason_key: string; comment?: string },
  config: TiktokConfig,
): Promise<any> {
  if (!cancelId || !payload?.reject_reason_key) {
    throw new Error('Invalid input: cancelId and reject_reason_key are required');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter2(config, timestamp);
  const path = TiktokHelper.replacePlaceholder(
    TIKTOK_PATH_202309.REJECT_CANCELLATION,
    TIKTOK_PATH_PLACEHOLDER.CANCEL,
    cancelId,
  );

  const url = TiktokHelper.genURLWithSignature(path, commonParam, config, payload);
  const headers = TiktokHelper.getHeaders(config);
  return TiktokHelper.httpPost(url, payload, headers);
}

/**
 * Approve a buyer return/refund request (v202309).
 */
export async function approveReturn(
  returnId: string,
  payload: { decision: 'APPROVE_REFUND' | 'APPROVE_RETURN' | 'APPROVE_RECEIVED_PACKAGE' },
  config: TiktokConfig,
): Promise<any> {
  if (!returnId || !payload?.decision) {
    throw new Error('Invalid input: returnId and decision are required');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter2(config, timestamp);
  const path = TiktokHelper.replacePlaceholder(
    TIKTOK_PATH_202309.APPROVE_RETURN,
    TIKTOK_PATH_PLACEHOLDER.RETURN,
    returnId,
  );

  const url = TiktokHelper.genURLWithSignature(path, commonParam, config, payload);
  const headers = TiktokHelper.getHeaders(config);
  return TiktokHelper.httpPost(url, payload, headers);
}

/**
 * Reject a buyer return/refund request (v202309).
 */
export async function rejectReturn(
  returnId: string,
  payload: {
    decision: 'REJECT_REFUND' | 'REJECT_RETURN' | 'REJECT_RECEIVED_PACKAGE';
    reject_reason_key: string;
    comment?: string;
  },
  config: TiktokConfig,
): Promise<any> {
  if (!returnId || !payload?.decision || !payload?.reject_reason_key) {
    throw new Error('Invalid input: returnId, decision and reject_reason_key are required');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter2(config, timestamp);
  const path = TiktokHelper.replacePlaceholder(
    TIKTOK_PATH_202309.REJECT_RETURN,
    TIKTOK_PATH_PLACEHOLDER.RETURN,
    returnId,
  );

  const url = TiktokHelper.genURLWithSignature(path, commonParam, config, payload);
  const headers = TiktokHelper.getHeaders(config);
  return TiktokHelper.httpPost(url, payload, headers);
}
