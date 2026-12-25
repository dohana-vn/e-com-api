import {
  LAZADA_PRODUCT_STATUS,
  LZD_ALGORITHM,
  LZD_AUTH_PATHS,
  LZD_DIGEST,
  LZD_END_POINT,
  LZD_END_POINT_TOKEN,
  LZD_REGION_END_POINTS,
} from './constant';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { createHmac } from 'crypto';
import { LazadaConfig } from '../dto/request/config.request';

export type LazadaHttpMethod = 'GET' | 'POST';

export interface LazadaRequestOptions {
  timeoutMs?: number;
  context?: string;
}

const DEFAULT_TIMEOUT_MS = 15000;

const NETWORK_ERROR_CODES = new Set([
  'ECONNABORTED',
  'ECONNRESET',
  'ECONNREFUSED',
  'ETIMEDOUT',
  'EAI_AGAIN',
  'ENOTFOUND',
  'ERR_NETWORK',
  'ERR_SOCKET_CLOSED',
]);

const RATE_LIMIT_CODES = new Set([
  '901',
  '998',
  'ApiCallLimit',
  'HOT_KEY_BLOCK_EXCEPTION',
]);

/**
 * Normalized Lazada API error.
 *
 * Lazada returns `{ code: '0' }` on success and non-zero `code` on failure.
 * Transport errors (timeout / DNS / 5xx) are wrapped in the same class so
 * callers only need one error type to inspect.
 */
export class LazadaApiError extends Error {
  code: string;
  type?: string;
  requestId?: string;
  httpStatus?: number;
  path?: string;
  raw?: any;

  constructor(options: {
    code: string;
    message: string;
    type?: string;
    requestId?: string;
    httpStatus?: number;
    path?: string;
    raw?: any;
  }) {
    super(options.message);
    this.name = 'LazadaApiError';
    this.code = options.code;
    this.type = options.type;
    this.requestId = options.requestId;
    this.httpStatus = options.httpStatus;
    this.path = options.path;
    this.raw = options.raw;
  }

  private get text(): string {
    return `${this.code ?? ''} ${this.message ?? ''} ${this.type ?? ''}`;
  }

  get isRefreshTokenError(): boolean {
    return /IllegalRefreshToken|refresh[_ ]token.*(invalid|expired)/i.test(this.text);
  }

  get isAuthError(): boolean {
    if (this.httpStatus === 401 && !this.isRefreshTokenError) return true;
    return /IllegalAccessToken|InvalidAccessToken|InvalidSession|AccessTokenExpired|access token is invalid|access token.*expired/i.test(
      this.text,
    );
  }

  /** Lazada order query limit: 10 requests / 30s for the same seller + order. */
  get isOrderQueryLimit(): boolean {
    return /E1009|Query limit exceeded/i.test(this.text);
  }

  get isRateLimit(): boolean {
    if (this.httpStatus === 429) return true;
    if (RATE_LIMIT_CODES.has(String(this.code))) return true;
    if (this.isOrderQueryLimit) return true;
    return /ApiCallLimit|too frequent|HOT_KEY_BLOCK_EXCEPTION|limit service request speed/i.test(
      this.text,
    );
  }

  get isRetryable(): boolean {
    if (this.isRateLimit) return true;
    if (typeof this.httpStatus === 'number' && this.httpStatus >= 500) return true;
    return NETWORK_ERROR_CODES.has(this.code) || this.code === 'LazadaNetworkError';
  }

  /** Business/validation errors must not be retried. */
  get isBusinessError(): boolean {
    return !this.isRetryable && !this.isAuthError && !this.isRefreshTokenError;
  }
}

export function keySort(unordered: Record<string, any>) {
  return Object.keys(unordered)
    .sort()
    .reduce(function (ordered, key) {
      ordered[key] = unordered[key];
      return ordered;
    }, {});
}

export function concatDictionaryKeyValue(object: Record<string, any>) {
  return Object.keys(object).reduce(function (concatString, key) {
    const value = object[key];
    if (value === undefined || value === null || value === '') return concatString;
    return concatString.concat(key + String(value));
  }, '');
}

export function createSignature(path: string, payload: Record<string, any>, appSecret: string) {
  const uri = concatDictionaryKeyValue(keySort(payload));
  const input = `${path}${uri}`;
  const hash = createHmac(LZD_ALGORITHM, appSecret).update(input).digest(LZD_DIGEST);
  return hash.toUpperCase();
}

export function parseToRequestParam(obj: Record<string, any>) {
  let str = '';
  for (const key in obj) {
    const value = obj[key];
    if (value === undefined || value === null || value === '') continue;
    if (str !== '') {
      str += '&';
    }
    str += key + '=' + encodeURIComponent(String(value));
  }
  return str;
}

export function toRequestProductsXML(skus: string[]) {
  return `<Request> <Product> <Skus> ${skus.join(' ')} </Skus> </Product> </Request>`;
}

export function toProductXML(itemId: string | number, skuId: string | number, sellerSku: string | undefined, quantity: number) {
  return `<Sku> <ItemId>${itemId}</ItemId> <SkuId>${skuId}</SkuId> <SellerSku>${sellerSku}</SellerSku> <SellableQuantity>${quantity}</SellableQuantity> </Sku>`;
}

export function productParametersXML(itemId: string | number, skuId: string | number, sellerSku: string | undefined, status: LAZADA_PRODUCT_STATUS) {
  return `<Sku> <ItemId>${itemId}</ItemId> <SkuId>${skuId}</SkuId> <SellerSku>${sellerSku}</SellerSku><Status>${status}</Status></Sku>`;
}

export function priceParametersXML(itemId: string | number, skuId: string | number, sellerSku: string | undefined, price: number) {
  return `<Sku> <ItemId>${itemId}</ItemId> <SkuId>${skuId}</SkuId> <SellerSku>${sellerSku}</SellerSku><Price>${price}</Price></Sku>`;
}

/**
 * Lazada expects complex values (objects/arrays) as JSON strings in request
 * parameters and form fields.
 */
export function flattenPayloadForTransport(payload?: Record<string, any>): Record<string, string> {
  const flat: Record<string, string> = {};
  if (!payload) return flat;
  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined || value === null || value === '') continue;
    flat[key] =
      typeof value === 'object'
        ? JSON.stringify(value)
        : typeof value === 'boolean'
          ? String(value)
          : String(value);
  }
  return flat;
}

export function resolveEndPoint(config: LazadaConfig, path: string): string {
  if (LZD_AUTH_PATHS.includes(path)) {
    return LZD_END_POINT_TOKEN;
  }
  if (config?.endPoint) {
    return String(config.endPoint).replace(/\/+$/, '');
  }
  const region = String(config?.countryCode ?? '').toLowerCase();
  return LZD_REGION_END_POINTS[region] ?? LZD_END_POINT;
}

function buildAuthFields(config: LazadaConfig, path: string): Record<string, string> {
  const fields: Record<string, string> = {
    app_key: config.appKey,
    sign_method: LZD_ALGORITHM,
    timestamp: String(getTimestampMilisec()),
  };
  if (config.appAccessToken && !LZD_AUTH_PATHS.includes(path)) {
    fields.access_token = config.appAccessToken;
  }
  return fields;
}

function toLazadaApiError(err: unknown, path: string, context?: string): LazadaApiError {
  if (err instanceof LazadaApiError) return err;

  if (axios.isAxiosError(err)) {
    const axiosErr = err as AxiosError<any>;
    const data = axiosErr.response?.data;
    const status = axiosErr.response?.status;
    if (data && typeof data === 'object' && (data.code !== undefined || data.message || data.type)) {
      return new LazadaApiError({
        code: String(data.code ?? data.error_code ?? 'LazadaError'),
        type: data.type,
        message: String(data.message ?? data.error_msg ?? data.msg ?? axiosErr.message),
        requestId: data.request_id ?? data.requestId,
        httpStatus: status,
        path,
        raw: data,
      });
    }
    return new LazadaApiError({
      code: axiosErr.code ?? 'LazadaNetworkError',
      message: `${context ? `${context}: ` : ''}${axiosErr.message}`,
      httpStatus: status,
      path,
      raw: data ?? axiosErr.toJSON?.(),
    });
  }

  if (err instanceof Error) {
    return new LazadaApiError({
      code: 'LazadaError',
      message: `${context ? `${context}: ` : ''}${err.message}`,
      path,
    });
  }

  return new LazadaApiError({
    code: 'LazadaError',
    message: `${context ? `${context}: ` : ''}${String(err)}`,
    path,
  });
}

/**
 * Perform an authenticated (or auth-exchange) Lazada Open Platform request.
 *
 * - GET: all params go in the query string.
 * - POST: auth params go in the query string, business params in an
 *   `application/x-www-form-urlencoded` body. The signature covers both pools
 *   (this matches Lazada's official SDK convention for POST APIs).
 *
 * Throws `LazadaApiError` for non-`0` business codes and transport errors.
 */
export async function callLazadaApi<T = any>(
  config: LazadaConfig,
  method: LazadaHttpMethod,
  path: string,
  params?: Record<string, any>,
  options: LazadaRequestOptions = {},
): Promise<T> {
  const authFields = buildAuthFields(config, path);
  const businessFields = flattenPayloadForTransport(params);
  const signaturePayload = keySort({ ...authFields, ...businessFields });
  const sign = createSignature(path, signaturePayload, config.appSecret);
  const baseUrl = resolveEndPoint(config, path);

  let url: string;
  let body: string | undefined;
  let headers: Record<string, string> = {};

  if (method === 'GET') {
    const query = parseToRequestParam({ ...signaturePayload, sign });
    url = `${baseUrl}${path}?${query}`;
  } else {
    const authQuery = parseToRequestParam({ ...authFields, sign });
    url = `${baseUrl}${path}?${authQuery}`;
    const form = new URLSearchParams();
    for (const [key, value] of Object.entries(businessFields)) {
      form.set(key, value);
    }
    body = form.toString();
    headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
  }

  const requestConfig: AxiosRequestConfig = {
    method,
    url,
    data: body,
    headers,
    timeout: options.timeoutMs ?? config.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  };

  try {
    const res = await axios.request(requestConfig);
    const data = res.data;
    if (data && typeof data === 'object' && data.code !== undefined && String(data.code) !== '0') {
      throw new LazadaApiError({
        code: String(data.code),
        type: data.type,
        message: String(data.message ?? 'Lazada API returned an error'),
        requestId: data.request_id ?? data.requestId,
        httpStatus: res.status,
        path,
        raw: data,
      });
    }
    return data as T;
  } catch (err) {
    throw toLazadaApiError(err, path, options.context);
  }
}

// ---------------------------------------------------------------------------
// Legacy low-level helpers (kept for backwards compatibility)
// ---------------------------------------------------------------------------

async function legacyRequest(method: LazadaHttpMethod, baseUrl: string, path: string, payload: any, appSecret: string) {
  const sortObject = keySort(flattenPayloadForTransport(payload));
  const params = parseToRequestParam(sortObject);
  const signature = createSignature(path, sortObject, appSecret);
  const url = `${baseUrl}${path}?${params}&sign=${signature}`;
  try {
    const res = method === 'GET' ? await axios.get(url) : await axios.post(url);
    const data = res.data;
    if (data && typeof data === 'object' && data.code !== undefined && String(data.code) !== '0') {
      throw new LazadaApiError({
        code: String(data.code),
        type: data.type,
        message: String(data.message ?? 'Lazada API returned an error'),
        requestId: data.request_id,
        httpStatus: res.status,
        path,
        raw: data,
      });
    }
    return data;
  } catch (err) {
    throw toLazadaApiError(err, path);
  }
}

async function httpGet(path: string, payload: Record<string, any>, appSecret: string) {
  return legacyRequest('GET', LZD_END_POINT, path, payload, appSecret);
}

export async function executePOST(path: string, payload: Record<string, any>, appSecret: string) {
  return legacyRequest('POST', LZD_END_POINT, path, payload, appSecret);
}

export async function executeAuth(path: string, payload: Record<string, any>, appSecret: string) {
  return legacyRequest('GET', LZD_END_POINT_TOKEN, path, payload, appSecret);
}

function createProductParametersXML2(payload: any) {
  const {
    primaryCategory,
    images,
    name,
    description,
    disableAttributeAutoFill,
    brand_id,
    video,
    phoneType,
    warrantyType,
    skus,
  } = payload;

  const skusXML = skus
    .map((sku: any) => {
      return `
        <Sku>
            <SellerSku>${sku.sellerSku}</SellerSku>
            <quantity>${sku.quantity}</quantity>
            <price>${sku.price}</price>
            <special_price>${sku.specialPrice}</special_price>
            <package_height>${sku.packageHeight}</package_height>
            <package_length>${sku.packageLength}</package_length>
            <package_width>${sku.packageWidth}</package_width>
            <package_weight>${sku.packageWeight}</package_weight>
            <Images>
                ${sku.images.map((image: string) => `<Image>${image}</Image>`).join('\n')}
            </Images>
        </Sku>
    `;
    })
    .join('\n');

  return `<Request>
    <Product>
        <PrimaryCategory>${primaryCategory}</PrimaryCategory>
        <Images>
            ${images.map((image: string) => `<Image>${image}</Image>`).join('\n')}
        </Images>
        <Attributes>
            <name>${name}</name>
            <description>${description}</description>
            <disableAttributeAutoFill>${disableAttributeAutoFill}</disableAttributeAutoFill>
            <brand_id>${brand_id}</brand_id>
            <video>${video}</video>
            <phone_type>${phoneType}</phone_type>
            <warranty_type>${warrantyType}</warranty_type>
        </Attributes>
        <Skus>
            ${skusXML}
        </Skus>
    </Product>
</Request>`;
}

function getTimestampMilisec() {
  return new Date().getTime().toString();
}

function getTimestampSec() {
  return Math.floor(Date.now() / 1000);
}

function isTokenExpired(time: any): boolean {
  if (time === null || time === undefined) return true;
  let value = Number(time);
  if (!Number.isFinite(value)) return true;
  if (String(time).length === 13) {
    value = value / 1000;
  }
  const now = Math.floor(Date.now() / 1000);
  return value <= now;
}

export {
  httpGet,
  getTimestampMilisec,
  getTimestampSec,
  isTokenExpired,
  createProductParametersXML2,
};
