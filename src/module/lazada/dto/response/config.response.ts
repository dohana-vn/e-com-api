interface CountryUserInfo {
  country: string;
  user_id: string;
  seller_id: string;
  short_code: string;
}

interface ResponseGetAccessToken {
  code?: string;
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in?: number;
  country?: string;
  country_user_info?: CountryUserInfo[];
  country_user_info_list?: CountryUserInfo[];
  account?: string;
  account_id?: string;
  account_platform?: string;
  request_id?: string;
}

interface ResponseGetSeller {
  code?: string;
  data?: {
    name_company?: string;
    seller_id?: string | number;
    name?: string;
    short_code?: string;
    logo_url?: string;
    email?: string;
    cb?: boolean;
    location?: string;
    status?: string;
    verified?: boolean;
    marketplaceEaseMode?: boolean;
    [key: string]: any;
  };
  request_id?: string;
}

export {
  CountryUserInfo as LazadaCountryUserInfo,
  ResponseGetAccessToken as LazadaResponseAccessToken,
  ResponseGetSeller as LazadaResponseGetSeller,
};
