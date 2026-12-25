import { LAZADA_PATH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';

export function getPayoutStatus(
  config: LazadaConfig,
  payload: { created_after: string },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.PAYOUT_STATUS, payload);
}

export function queryTransactionDetails(
  config: LazadaConfig,
  payload: {
    start_time: string;
    end_time: string;
    offset?: string | number;
    limit?: string | number;
    trans_type?: string | number;
    trade_order_id?: string | number;
    trade_order_line_id?: string | number;
    [key: string]: any;
  },
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.TRANSACTION_DETAILS, payload);
}

export function queryAccountTransactions(
  config: LazadaConfig,
  payload: {
    start_time: string;
    end_time: string;
    page_num: number;
    page_size: number;
    transaction_type?: string;
    sub_transaction_type?: string;
    transaction_number?: string;
    [key: string]: any;
  },
): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.ACCOUNT_TRANSACTIONS, payload);
}

export function queryLogisticsFeeDetail(
  config: LazadaConfig,
  payload: Record<string, any>,
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.LOGISTICS_FEE_DETAIL, payload);
}
