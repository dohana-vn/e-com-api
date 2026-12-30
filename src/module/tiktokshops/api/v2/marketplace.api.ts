import { TIKTOK_PATH_202309, TIKTOK_PATH_FINANCE } from '../../common/constant';
import * as TiktokHelper from '../../common/helper';
import { TiktokConfig } from '../../dto/request/config.request';

function pathParam(path: string, key: string, value: string | number): string {
  return path.replace(`{${key}}`, String(value));
}

function tiktokGet(
  path: string,
  config: TiktokConfig,
  query?: Record<string, any>,
): Promise<any> {
  const timestamp = Math.floor(Date.now() / 1000);
  const commonParam = TiktokHelper.commonParameter3(config, query ?? {}, timestamp);
  const url = TiktokHelper.genURLWithSignatureV2(path, commonParam, config);
  return TiktokHelper.httpGet(url, config);
}

function tiktokPost(
  path: string,
  payload: Record<string, any> | undefined,
  config: TiktokConfig,
): Promise<any> {
  const timestamp = Math.floor(Date.now() / 1000);
  const body = payload ?? {};
  const commonParam = TiktokHelper.commonParameter3(config, {}, timestamp);
  const url = TiktokHelper.genURLWithSignatureV2(path, commonParam, config, body);
  return TiktokHelper.httpPost(url, body, TiktokHelper.getHeaders(config));
}

function tiktokPut(
  path: string,
  payload: Record<string, any> | undefined,
  config: TiktokConfig,
): Promise<any> {
  const timestamp = Math.floor(Date.now() / 1000);
  const body = payload ?? {};
  const commonParam = TiktokHelper.commonParameter3(config, {}, timestamp);
  const url = TiktokHelper.genURLWithSignatureV2(path, commonParam, config, body);
  return TiktokHelper.httpPut(url, body, TiktokHelper.getHeaders(config));
}


// ---------------------------------------------------------------------------
// Product
// ---------------------------------------------------------------------------

export async function updateProduct(productId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPut(pathParam(TIKTOK_PATH_202309.PRODUCT_EDIT, 'product_id', productId), payload, config);
}

export async function partialEditProduct(productId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.PRODUCT_PARTIAL_EDIT, 'product_id', productId), payload, config);
}

export async function updateInventory(
  productId: string,
  skus: Array<{ id: string; quantity: number }>,
  config: TiktokConfig,
): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.PRODUCT_INVENTORY_UPDATE, 'product_id', productId), { skus }, config);
}

export async function updatePrice(
  productId: string,
  skus: Array<Record<string, any>>,
  config: TiktokConfig,
): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.PRODUCT_PRICE_UPDATE, 'product_id', productId), { skus }, config);
}

export async function inventorySearch(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PRODUCT_INVENTORY_SEARCH, payload, config);
}

export async function searchProductsV2(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PRODUCT_LIST_V2, payload, config);
}

export async function categoryRecommend(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PRODUCT_CATEGORY_RECOMMEND, payload, config);
}

export async function createCustomBrand(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PRODUCT_BRANDS, payload, config);
}

export async function getProductDiagnoses(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.PRODUCT_DIAGNOSES, config, params);
}

export async function getProductSeoWords(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.PRODUCT_SEO_WORDS, config, params);
}

export async function getRecommendedProductTitleDescription(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.PRODUCT_SUGGESTIONS, config, params);
}

export async function checkListingPrerequisites(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.PRODUCT_LISTING_PREREQUISITES, config, params);
}

export async function checkProductListing(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PRODUCT_LISTING_CHECK, payload, config);
}

export async function getGlobalCategories(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.GLOBAL_CATEGORIES, config);
}

export async function getGlobalAttributes(categoryId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.GLOBAL_ATTRIBUTES, 'category_id', categoryId), config);
}

export async function getGlobalRules(categoryId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.GLOBAL_RULES, 'category_id', categoryId), config);
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export async function getOrderDetailV2(orderNumber: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.ORDER_DETAIL_V2, config, { ids: orderNumber });
}

export async function getOrderPriceDetail(orderId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.ORDER_PRICE_DETAIL, 'order_id', orderId), config);
}

export async function searchExternalOrders(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.ORDER_EXTERNAL_SEARCH, payload, config);
}

export async function addExternalOrderReferences(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.ORDER_EXTERNAL_ADD, payload, config);
}

export async function getExternalOrderReferences(orderId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.ORDER_EXTERNAL_GET, 'order_id', orderId), config);
}

// ---------------------------------------------------------------------------
// Fulfillment
// ---------------------------------------------------------------------------

export async function shipPackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PACKAGES_SHIP, payload, config);
}

export async function getOrderTracking(orderId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.ORDER_TRACKING, 'order_id', orderId), config);
}

export async function getOrderSplitAttributes(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.ORDER_SPLIT_ATTRIBUTES, config);
}

export async function confirmOrderSplit(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.ORDER_SPLIT, 'order_id', orderId), payload, config);
}

export async function getEligibleShippingServices(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.ORDER_SHIPPING_SERVICES, 'order_id', orderId), payload, config);
}

export async function updateOrderShippingInfo(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.ORDER_SHIPPING_INFO, 'order_id', orderId), payload, config);
}

export async function combinePackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PACKAGES_COMBINE, payload, config);
}

export async function uncombinePackages(packageId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.PACKAGES_UNCOMBINE, 'package_id', packageId), payload, config);
}

export async function updatePackageDeliveryStatus(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PACKAGES_DELIVER, payload, config);
}

export async function markPackageShipped(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.ORDER_MARK_SHIPPED, 'order_id', orderId), payload, config);
}

export async function createPackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PACKAGES_CREATE, payload, config);
}

export async function searchCombinablePackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.PACKAGES_COMBINABLE, payload, config);
}

export async function queryCustomsInfo(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.ORDER_CUSTOMS_QUERY, payload, config);
}

export async function submitCustomsInfo(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.ORDER_CUSTOMS_SUBMIT, payload, config);
}

export async function submitShippingEvidence(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.SHIPPING_EVIDENCE_SUBMIT, payload, config);
}

export async function queryShippingEvidence(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.SHIPPING_EVIDENCE_QUERY, payload, config);
}

// ---------------------------------------------------------------------------
// Logistics
// ---------------------------------------------------------------------------

export async function getWarehouses(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.WAREHOUSES, config);
}

export async function getGlobalWarehouses(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.GLOBAL_WAREHOUSES, config);
}

export async function getWarehouseDeliveryOptions(warehouseId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.WAREHOUSE_DELIVERY_OPTIONS, 'warehouse_id', warehouseId), config);
}

export async function getShippingProviders(deliveryOptionId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.SHIPPING_PROVIDERS, 'delivery_option_id', deliveryOptionId), config);
}

export async function getShippingTemplateAvailability(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.SELLER_TEMPLATES, config);
}

export async function checkShippingTemplateExistence(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.SELLER_TEMPLATE_EXIST, config);
}

export async function getLogisticsTracking(orderId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.LOGISTICS_ORDER_TRACKING, 'order_id', orderId), config);
}

// ---------------------------------------------------------------------------
// Returns / Refunds / Cancellations
// ---------------------------------------------------------------------------

export async function searchReturnsV2(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.SEARCH_RETURN_V2, payload, config);
}

export async function getReturnRecords(returnId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.RETURN_RECORDS, 'return_id', returnId), config);
}

export async function getRejectReasons(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.RETURN_REJECT_REASONS, config);
}

export async function approveReturn(returnId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.RETURN_APPROVE, 'return_id', returnId), payload, config);
}

export async function rejectReturn(returnId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.RETURN_REJECT, 'return_id', returnId), payload, config);
}

export async function approveCancellation(cancelId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.CANCELLATION_APPROVE, 'cancel_id', cancelId), payload, config);
}

export async function rejectCancellation(cancelId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(pathParam(TIKTOK_PATH_202309.CANCELLATION_REJECT, 'cancel_id', cancelId), payload, config);
}

export async function searchCancellations(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.CANCELLATIONS_SEARCH, payload, config);
}

export async function cancelOrder(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.CANCELLATION_CREATE, payload, config);
}

export async function createReturn(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.RETURN_CREATE, payload, config);
}

export async function calculateRefund(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.REFUND_CALCULATE, payload, config);
}

export async function getDecisionEligibility(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.DECISION_ELIGIBILITY, config);
}

export async function getAvailableReviewDecisions(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.REVIEW_DECISIONS, config);
}

export async function searchAftersalesRequests(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.AFTERSALE_SEARCH, payload, config);
}

export async function reviewAftersalesRequests(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.AFTERSALE_REVIEW, payload, config);
}

export async function getAftersaleEligibility(orderId: string, config: TiktokConfig): Promise<any> {
  return tiktokGet(pathParam(TIKTOK_PATH_202309.AFTERSALE_ELIGIBILITY, 'order_id', orderId), config);
}

export async function searchRma(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.RMA_SEARCH, payload, config);
}

export async function uploadReturnShippingInfo(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPost(TIKTOK_PATH_202309.RETURN_SHIPPING_DOCUMENT, payload, config);
}

// ---------------------------------------------------------------------------
// Finance / Event / Authorization
// ---------------------------------------------------------------------------

export async function getAccountBalances(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_FINANCE.ACCOUNT_BALANCES, config, params);
}

export async function getAccountTransactions(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_FINANCE.ACCOUNT_TRANSACTIONS, config, params);
}

export async function getShopWebhooks(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.EVENT_WEBHOOKS, config);
}

export async function updateShopWebhook(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return tiktokPut(TIKTOK_PATH_202309.EVENT_WEBHOOKS, payload, config);
}

export async function getAuthorizedCategoryAssets(config: TiktokConfig): Promise<any> {
  return tiktokGet(TIKTOK_PATH_202309.AUTHORIZED_CATEGORY_ASSETS, config);
}
