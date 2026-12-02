import { TIKTOK_PATH_202309, TIKTOK_PATH_PLACEHOLDER } from '../../common/constant';
import * as TiktokHelper from '../../common/helper';
import { TiktokConfig } from '../../dto/request/config.request';

/**
 * Get statement transactions (settlement, platform fees, shipping fees, affiliate commissions)
 * for a specific TikTok Shop order (v202309).
 * @param orderId - TikTok Shop order ID.
 * @param config - Tiktok API configuration.
 */
export async function getOrderStatementTransactions(orderId: string, config: TiktokConfig): Promise<any> {
  if (!orderId) {
    throw new Error('Invalid input: orderId is required');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter2(config, timestamp);
  const path = TiktokHelper.replacePlaceholder(
    TIKTOK_PATH_202309.ORDER_STATEMENT_TRANSACTIONS,
    TIKTOK_PATH_PLACEHOLDER.ORDER,
    orderId,
  );

  const url = TiktokHelper.genURLWithSignature(path, commonParam, config);
  return TiktokHelper.httpGet(url, config);
}
