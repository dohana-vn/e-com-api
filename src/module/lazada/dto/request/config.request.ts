interface Config {
  appKey: string;
  appSecret: string;
  /** Lazada marketplace country code: vn | sg | my | th | ph | id (or cb for cross-border). */
  countryCode?: string;
  shopId?: string;
  appAccessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
  refreshExpiresIn?: number;
  /** Force a specific REST base URL (used for tests / overrides). */
  endPoint?: string;
  /** Request timeout in milliseconds (default 15000). */
  timeoutMs?: number;
}

export interface ConfigList {
  [shopId: string]: Config;
}

export { Config as LazadaConfig, ConfigList as LazadaConfigList };
