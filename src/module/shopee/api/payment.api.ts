import * as ShopeeHelper from '../common/helper';
import { SHOPEE_END_POINT, SHOPEE_PATH } from '../common/constant';
import { ShopeeConfig } from '../dto/request/config.request';

/**
 * Get escrow (payout/settlement) detail for a Shopee order, including
 * platform fees, shipping rebates, vouchers, and net seller income.
 * @param orderSn - Shopee order serial number.
 * @param config - Shopee API configuration.
 */
export async function getEscrowDetail(orderSn: string, config: ShopeeConfig): Promise<any> {
  if (!orderSn) {
    throw new Error('orderSn is required');
  }

  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(SHOPEE_PATH.GET_ESCROW, config, timestamp);
  const commonParam = ShopeeHelper.buildCommonParams(config, signature, timestamp, {
    order_sn: orderSn,
  });

  const url = `${SHOPEE_END_POINT}${SHOPEE_PATH.GET_ESCROW}${commonParam}`;
  return ShopeeHelper.httpGet(url, config);
}
