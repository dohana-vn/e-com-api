import { LAZADA_PATH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';

export function traceOrder(
  config: LazadaConfig,
  payload: {
    order_id: string | number;
    locale?: string;
    ofcPackageIdList?: string[];
    [key: string]: any;
  },
): Promise<any> {
  const params: Record<string, any> = { ...payload, order_id: String(payload.order_id) };
  return callLazadaApi(config, 'GET', LAZADA_PATH.TRACE_ORDER, params);
}
