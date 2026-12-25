import { LAZADA_PATH, LAZADA_PRODUCT_STATUS } from '../common/constant';
import {
  callLazadaApi,
  createProductParametersXML2,
  priceParametersXML,
  productParametersXML,
  toProductXML,
  toRequestProductsXML,
} from '../common/helper';
import { LazadaConfig } from '../dto/request/config.request';
import {
  LZD_UPDATE_SELLABLE_QUANTITY,
  LZD_UPDATE_STATUS_PRODUCT,
} from '../dto/request/product.request';

export interface LazadaGetProductsParams {
  filter?: string;
  update_before?: string;
  update_after?: string;
  create_before?: string;
  create_after?: string;
  offset?: number;
  limit?: number;
  options?: string | number;
  sku_seller_list?: string | string[];
  [key: string]: any;
}

export interface LazadaPriceQuantitySku {
  itemId: string | number;
  skuId: string | number;
  sellerSku?: string;
  price?: number | string;
  salePrice?: number | string;
  saleStartDate?: string;
  saleEndDate?: string;
  quantity?: number;
  [key: string]: any;
}

/**
 * Single page of `/products/get`.
 */
export function getProductsPage(config: LazadaConfig, params: LazadaGetProductsParams = {}): Promise<any> {
  const payload: Record<string, any> = { ...params };
  if (payload.limit !== undefined) {
    payload.limit = Math.min(50, Math.max(1, Number(payload.limit) || 50));
  }
  if (Array.isArray(payload.sku_seller_list)) {
    payload.sku_seller_list = JSON.stringify(payload.sku_seller_list);
  }
  return callLazadaApi(config, 'GET', LAZADA_PATH.PRODUCT_GET, payload);
}

/**
 * Fetch all products (paginated). Returns the flat list of products.
 * `params` may contain `filter`, `update_after`, ...
 */
export async function getProducts(config: LazadaConfig, params: LazadaGetProductsParams = {}): Promise<any[]> {
  const productList: any[] = [];
  let offset = 0;
  const limit = Math.min(50, Math.max(1, Number(params.limit ?? 50) || 50));

  while (offset < 10000) {
    const res = await getProductsPage(config, { ...params, offset, limit });
    const products = res?.data?.products;
    if (!Array.isArray(products) || products.length === 0) break;
    productList.push(...products);
    const total = Number(res?.data?.total_products ?? 0);
    offset += products.length;
    if (products.length < limit || (total > 0 && offset >= total)) break;
  }
  return productList;
}

/**
 * Get single product by item id. `/product/item/get`.
 */
export function getProductItem(config: LazadaConfig, itemId: string | number): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.PRODUCT_ITEM_GET, { item_id: itemId });
}

/**
 * Update sellable quantity. `payload` is XML built from the provided SKUs.
 */
export function updateSellableQuantity(
  config: LazadaConfig,
  itemId: string | number,
  payload: Array<LZD_UPDATE_SELLABLE_QUANTITY>,
): Promise<any> {
  const xml = toRequestProductsXML(
    payload.map((x) => toProductXML(itemId, x.skuId, x?.sellerSku, x.quantity)),
  );
  return callLazadaApi(config, 'GET', LAZADA_PATH.UPDATE_SELLABLE_QUANTITY, {
    payload: xml,
  });
}

export function adjustSellableQuantity(
  config: LazadaConfig,
  itemId: string | number,
  payload: Array<LZD_UPDATE_SELLABLE_QUANTITY>,
): Promise<any> {
  const xml = toRequestProductsXML(
    payload.map((x) => toProductXML(itemId, x.skuId, x?.sellerSku, x.quantity)),
  );
  return callLazadaApi(config, 'POST', LAZADA_PATH.ADJUST_SELLABLE_QUANTITY, {
    payload: xml,
  });
}

/**
 * Update product/SKU status (active/inactive). `/product/update`.
 */
export function updateStatusProduct(
  config: LazadaConfig,
  itemId: string | number,
  payload: Array<LZD_UPDATE_STATUS_PRODUCT>,
): Promise<any> {
  const xml = toRequestProductsXML(
    payload.map((x) => productParametersXML(itemId, x.skuId, x?.sellerSku, x.status as LAZADA_PRODUCT_STATUS)),
  );
  return callLazadaApi(config, 'POST', LAZADA_PATH.UPDATE_PRODUCT, { payload: xml });
}

/**
 * Legacy update price helper (XML). Uses `/product/price_quantity/update`.
 */
export function updatePrice(
  config: LazadaConfig,
  itemId: string | number,
  payload: Array<{ skuId: string | number; sellerSku?: string; price: number | string }>,
): Promise<any> {
  const xml = toRequestProductsXML(
    payload.map((x) => priceParametersXML(itemId, x.skuId, x?.sellerSku, Number(x.price))),
  );
  return callLazadaApi(config, 'POST', LAZADA_PATH.UPDATE_PRICE, { payload: xml });
}

/**
 * Update price & stock for up to 50 SKUs (20 recommended by Lazada).
 * Accepts either raw XML payload or structured SKUs.
 */
export function updatePriceQuantity(
  config: LazadaConfig,
  payloadOrSkus: string | LazadaPriceQuantitySku[],
): Promise<any> {
  if (Array.isArray(payloadOrSkus)) {
    if (payloadOrSkus.length > 50) {
      throw new Error('Lazada updatePriceQuantity allows max 50 SKUs per request');
    }
    const skus = payloadOrSkus
      .map((sku) => {
        const parts: string[] = [
          `<ItemId>${sku.itemId}</ItemId>`,
          `<SkuId>${sku.skuId}</SkuId>`,
          sku.sellerSku ? `<SellerSku>${sku.sellerSku}</SellerSku>` : '',
          sku.price !== undefined ? `<Price>${sku.price}</Price>` : '',
          sku.salePrice !== undefined ? `<SalePrice>${sku.salePrice}</SalePrice>` : '',
          sku.saleStartDate ? `<SaleStartDate>${sku.saleStartDate}</SaleStartDate>` : '',
          sku.saleEndDate ? `<SaleEndDate>${sku.saleEndDate}</SaleEndDate>` : '',
          sku.quantity !== undefined ? `<Quantity>${sku.quantity}</Quantity>` : '',
        ].filter(Boolean);
        return `<Sku>${parts.join('')}</Sku>`;
      })
      .join('');
    const xml = `<Request><Product><Skus>${skus}</Skus></Product></Request>`;
    return callLazadaApi(config, 'POST', LAZADA_PATH.UPDATE_PRICE, { payload: xml });
  }
  return callLazadaApi(config, 'POST', LAZADA_PATH.UPDATE_PRICE, { payload: payloadOrSkus });
}

export function getCategoryTree(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.CATEGORY_TREE, payload);
}

export function getCategorySuggestion(config: LazadaConfig, productName: string): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.CATEGORY_SUGGESTION, {
    product_name: productName,
  });
}

export function getCategoryAttributes(config: LazadaConfig, categoryId: string | number): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.CATEGORY_ATTRIBUTES, {
    primary_category_id: categoryId,
  });
}

export function getBrandByPages(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.CATEGORY_BRANDS, {
    startRow: 0,
    pageSize: 20,
    ...payload,
  });
}

export function createProduct(payload: any, config: LazadaConfig): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.CREATE_PRODUCT, {
    payload: createProductParametersXML2(payload),
  });
}

export function updateProduct(config: LazadaConfig, payload: string | Record<string, any>): Promise<any> {
  const body = typeof payload === 'string' ? payload : JSON.stringify(payload);
  return callLazadaApi(config, 'POST', LAZADA_PATH.UPDATE_PRODUCT, { payload: body });
}

export function removeProduct(
  config: LazadaConfig,
  payload: { seller_sku_list?: Array<string | number>; item_id?: string | number } | string,
): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.REMOVE_PRODUCT, {
    payload: typeof payload === 'string' ? payload : JSON.stringify(payload),
  });
}

export function deactivateProduct(config: LazadaConfig, payload: Record<string, any>): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.DEACTIVATE_PRODUCT, {
    apiRequestBody: JSON.stringify(payload),
  });
}

export function getQcStatus(config: LazadaConfig, payload: Record<string, any> = {}): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.QC_STATUS_GET, payload);
}

export function getSellerItemLimit(config: LazadaConfig): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.SELLER_ITEM_LIMIT);
}

export function migrateImage(config: LazadaConfig, payload: Record<string, any>): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.IMAGE_MIGRATE, payload);
}

export function migrateImages(config: LazadaConfig, payload: Record<string, any>): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.IMAGES_MIGRATE, payload);
}

export function setImages(config: LazadaConfig, payload: Record<string, any>): Promise<any> {
  return callLazadaApi(config, 'POST', LAZADA_PATH.IMAGES_SET, payload);
}

export function getImageResponse(config: LazadaConfig, payload: Record<string, any>): Promise<any> {
  return callLazadaApi(config, 'GET', LAZADA_PATH.IMAGE_RESPONSE, payload);
}
