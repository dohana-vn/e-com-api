import { TIKTOK_PATH_202309, TIKTOK_PATH_FINANCE } from '../../common/constant';
import * as TiktokHelper from '../../common/helper';
import { TiktokConfig } from '../../dto/request/config.request';

function pathParam(path: string, key: string, value: string | number): string {
  return path.replace(`{${key}}`, String(value));
}

// ---------------------------------------------------------------------------
// Product
// ---------------------------------------------------------------------------

export async function updateProduct(productId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'PUT', pathParam(TIKTOK_PATH_202309.PRODUCT_EDIT, 'product_id', productId), { body: payload });
}

export async function partialEditProduct(productId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', pathParam(TIKTOK_PATH_202309.PRODUCT_PARTIAL_EDIT, 'product_id', productId), { body: payload });
}

export async function updateInventory(
  productId: string,
  skus: Array<{ id: string; quantity: number }>,
  config: TiktokConfig,
): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.PRODUCT_INVENTORY_UPDATE, 'product_id', productId),
    { body: { skus } },
  );
}

export async function updatePrice(
  productId: string,
  skus: Array<Record<string, any>>,
  config: TiktokConfig,
): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.PRODUCT_PRICE_UPDATE, 'product_id', productId),
    { body: { skus } },
  );
}

export async function inventorySearch(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PRODUCT_INVENTORY_SEARCH, { body: payload });
}

export async function searchProductsV2(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PRODUCT_LIST_V2, { body: payload });
}

export async function categoryRecommend(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PRODUCT_CATEGORY_RECOMMEND, { body: payload });
}

export async function createCustomBrand(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PRODUCT_BRANDS, { body: payload });
}

export async function getProductDiagnoses(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.PRODUCT_DIAGNOSES, { query: params });
}

export async function getProductSeoWords(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.PRODUCT_SEO_WORDS, { query: params });
}

export async function getRecommendedProductTitleDescription(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.PRODUCT_SUGGESTIONS, { query: params });
}

export async function checkListingPrerequisites(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.PRODUCT_LISTING_PREREQUISITES, { query: params });
}

export async function checkProductListing(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PRODUCT_LISTING_CHECK, { body: payload });
}

export async function getGlobalCategories(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.GLOBAL_CATEGORIES);
}

export async function getGlobalAttributes(categoryId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', pathParam(TIKTOK_PATH_202309.GLOBAL_ATTRIBUTES, 'category_id', categoryId));
}

export async function getGlobalRules(categoryId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', pathParam(TIKTOK_PATH_202309.GLOBAL_RULES, 'category_id', categoryId));
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export async function getOrderDetailV2(orderNumber: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.ORDER_DETAIL_V2, { query: { ids: orderNumber } });
}

export async function getOrderPriceDetail(orderId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.ORDER_PRICE_DETAIL, 'order_id', orderId),
  );
}

export async function searchExternalOrders(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.ORDER_EXTERNAL_SEARCH, { body: payload });
}

export async function addExternalOrderReferences(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.ORDER_EXTERNAL_ADD, { body: payload });
}

export async function getExternalOrderReferences(orderId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.ORDER_EXTERNAL_GET, 'order_id', orderId),
  );
}

// ---------------------------------------------------------------------------
// Fulfillment
// ---------------------------------------------------------------------------

export async function shipPackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PACKAGES_SHIP, { body: payload });
}

export async function getOrderTracking(orderId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.ORDER_TRACKING, 'order_id', orderId),
  );
}

export async function getOrderSplitAttributes(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.ORDER_SPLIT_ATTRIBUTES);
}

export async function confirmOrderSplit(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.ORDER_SPLIT, 'order_id', orderId),
    { body: payload },
  );
}

export async function getEligibleShippingServices(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.ORDER_SHIPPING_SERVICES, 'order_id', orderId),
    { body: payload },
  );
}

export async function updateOrderShippingInfo(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.ORDER_SHIPPING_INFO, 'order_id', orderId),
    { body: payload },
  );
}

export async function combinePackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PACKAGES_COMBINE, { body: payload });
}

export async function uncombinePackages(packageId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.PACKAGES_UNCOMBINE, 'package_id', packageId),
    { body: payload },
  );
}

export async function updatePackageDeliveryStatus(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PACKAGES_DELIVER, { body: payload });
}

export async function markPackageShipped(orderId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.ORDER_MARK_SHIPPED, 'order_id', orderId),
    { body: payload },
  );
}

export async function createPackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PACKAGES_CREATE, { body: payload });
}

export async function searchCombinablePackages(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.PACKAGES_COMBINABLE, { body: payload });
}

export async function queryCustomsInfo(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.ORDER_CUSTOMS_QUERY, { body: payload });
}

export async function submitCustomsInfo(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.ORDER_CUSTOMS_SUBMIT, { body: payload });
}

export async function submitShippingEvidence(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.SHIPPING_EVIDENCE_SUBMIT, { body: payload });
}

export async function queryShippingEvidence(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.SHIPPING_EVIDENCE_QUERY, { body: payload });
}

// ---------------------------------------------------------------------------
// Logistics
// ---------------------------------------------------------------------------

export async function getWarehouses(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.WAREHOUSES);
}

export async function getGlobalWarehouses(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.GLOBAL_WAREHOUSES);
}

export async function getWarehouseDeliveryOptions(warehouseId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.WAREHOUSE_DELIVERY_OPTIONS, 'warehouse_id', warehouseId),
  );
}

export async function getShippingProviders(deliveryOptionId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.SHIPPING_PROVIDERS, 'delivery_option_id', deliveryOptionId),
  );
}

export async function getShippingTemplateAvailability(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.SELLER_TEMPLATES);
}

export async function checkShippingTemplateExistence(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.SELLER_TEMPLATE_EXIST);
}

export async function getLogisticsTracking(orderId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.LOGISTICS_ORDER_TRACKING, 'order_id', orderId),
  );
}

// ---------------------------------------------------------------------------
// Returns / Refunds / Cancellations
// ---------------------------------------------------------------------------

export async function searchReturnsV2(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.SEARCH_RETURN_V2, { body: payload });
}

export async function getReturnRecords(returnId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.RETURN_RECORDS, 'return_id', returnId),
  );
}

export async function getRejectReasons(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.RETURN_REJECT_REASONS);
}

export async function approveReturn(returnId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.RETURN_APPROVE, 'return_id', returnId),
    { body: payload },
  );
}

export async function rejectReturn(returnId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.RETURN_REJECT, 'return_id', returnId),
    { body: payload },
  );
}

export async function approveCancellation(cancelId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.CANCELLATION_APPROVE, 'cancel_id', cancelId),
    { body: payload },
  );
}

export async function rejectCancellation(cancelId: string, payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'POST',
    pathParam(TIKTOK_PATH_202309.CANCELLATION_REJECT, 'cancel_id', cancelId),
    { body: payload },
  );
}

export async function searchCancellations(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.CANCELLATIONS_SEARCH, { body: payload });
}

export async function cancelOrder(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.CANCELLATION_CREATE, { body: payload });
}

export async function createReturn(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.RETURN_CREATE, { body: payload });
}

export async function calculateRefund(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.REFUND_CALCULATE, { body: payload });
}

export async function getDecisionEligibility(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.DECISION_ELIGIBILITY);
}

export async function getAvailableReviewDecisions(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.REVIEW_DECISIONS);
}

export async function searchAftersalesRequests(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.AFTERSALE_SEARCH, { body: payload });
}

export async function reviewAftersalesRequests(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.AFTERSALE_REVIEW, { body: payload });
}

export async function getAftersaleEligibility(orderId: string, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(
    config,
    'GET',
    pathParam(TIKTOK_PATH_202309.AFTERSALE_ELIGIBILITY, 'order_id', orderId),
  );
}

export async function searchRma(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.RMA_SEARCH, { body: payload });
}

export async function uploadReturnShippingInfo(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'POST', TIKTOK_PATH_202309.RETURN_SHIPPING_DOCUMENT, { body: payload });
}

// ---------------------------------------------------------------------------
// Finance / Event / Authorization
// ---------------------------------------------------------------------------

export async function getAccountBalances(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_FINANCE.ACCOUNT_BALANCES, { query: params });
}

export async function getAccountTransactions(params: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_FINANCE.ACCOUNT_TRANSACTIONS, { query: params });
}

export async function getShopWebhooks(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.EVENT_WEBHOOKS);
}

export async function updateShopWebhook(payload: Record<string, any>, config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'PUT', TIKTOK_PATH_202309.EVENT_WEBHOOKS, { body: payload });
}

export async function getAuthorizedCategoryAssets(config: TiktokConfig): Promise<any> {
  return TiktokHelper.requestTiktok(config, 'GET', TIKTOK_PATH_202309.AUTHORIZED_CATEGORY_ASSETS);
}
