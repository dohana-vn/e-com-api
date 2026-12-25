import { LAZADA_PATH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';
import { LazadaResponseGetSeller } from '../dto/response/config.response';

export function getSeller(config: LazadaConfig): Promise<LazadaResponseGetSeller> {
  return callLazadaApi<LazadaResponseGetSeller>(config, 'GET', LAZADA_PATH.GET_SELLER);
}

export function getWarehouseBySellerId(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.WAREHOUSE_LIST, payload);
}

export function queryWarehouseDetailInfoBySellerId(
  config: LazadaConfig,
  payload: Record<string, any> = {},
): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.WAREHOUSE_DETAIL, payload);
}

export function getPickUpStoreList(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.PICKUP_STORE_LIST, payload);
}

export function getSellerMetricsById(config: LazadaConfig): Promise<any> {
  return callLazadaApi(config, 'GET', '/seller/metrics/get');
}

export function getSellerPerformance(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', '/seller/performance/get', payload);
}
