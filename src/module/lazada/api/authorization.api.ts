import { LAZADA_PATH, LZD_END_POINT_AUTH } from '../common/constant';
import { callLazadaApi } from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';
import { LazadaResponseAccessToken } from '../dto/response/config.response';

/**
 * Generate a Lazada seller authorization URL.
 */
export function generateAuthLink(redirectURL: string, appKey: string, state?: string) {
  const queryParams = new URLSearchParams({
    response_type: 'code',
    redirect_uri: redirectURL,
    client_id: appKey,
  });

  if (state) {
    queryParams.set('state', state);
  }

  return {
    url: `${LZD_END_POINT_AUTH}?${queryParams.toString()}`,
    redirect: redirectURL,
  };
}

/**
 * Exchange an authorization code for access_token + refresh_token.
 * Always hits https://auth.lazada.com/rest/auth/token/create.
 */
export function fetchTokenWithAuthCode(
  authCode: string,
  config: LazadaConfig,
): Promise<LazadaResponseAccessToken> {
  return callLazadaApi<LazadaResponseAccessToken>(config, 'GET', LAZADA_PATH.FETCH_TOKEN, {
    code: authCode,
  });
}

/**
 * Refresh access_token. Always hits https://auth.lazada.com/rest/auth/token/refresh.
 */
export function refreshToken(config: LazadaConfig): Promise<LazadaResponseAccessToken> {
  if (!config.refreshToken) {
    throw new Error('refreshToken is required to refresh a Lazada access token');
  }
  return callLazadaApi<LazadaResponseAccessToken>(config, 'GET', LAZADA_PATH.REFRESH_TOKEN, {
    refresh_token: config.refreshToken,
  });
}
