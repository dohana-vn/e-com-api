import { SHOPEE_END_POINT, SHOPEE_PATH } from '../common/constant';
import * as ShopeeHelper from '../common/helper';
import { ShopeeConfig } from '../dto/request/config.request';

type Params = Record<string, any>;

function filterParams(params?: Params): Params | undefined {
  if (!params) return undefined;
  const entries = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== null && value !== '',
  );
  return entries.length ? Object.fromEntries(entries) : undefined;
}

function shopeeGet(path: string, config: ShopeeConfig, params?: Params) {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(path, config, timestamp);
  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
    filterParams(params),
  );
  const url = `${SHOPEE_END_POINT}${path}${commonParam}`;
  return ShopeeHelper.httpGet(url, config);
}

function shopeePost(path: string, config: ShopeeConfig, payload?: Params) {
  const timestamp = ShopeeHelper.getTimestampNow();
  const signature = ShopeeHelper.signRequest(path, config, timestamp);
  const commonParam = ShopeeHelper.buildCommonParams(
    config,
    signature,
    timestamp,
  );
  const url = `${SHOPEE_END_POINT}${path}${commonParam}`;
  return ShopeeHelper.httpPost(
    url,
    payload ?? {},
    ShopeeHelper.getHeaders(config),
  );
}

// ---------------------------------------------------------------------------
// Product
// ---------------------------------------------------------------------------

export function getItemExtraInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_ITEM_EXTRA_INFO, config, params);
}
export function getItemLimit(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_ITEM_LIMIT, config, params);
}
export function updateItem(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_ITEM, config, payload);
}
export function updateTierVariation(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_TIER_VARIATION, config, payload);
}
export function initTierVariation(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.INIT_TIER_VARIATION, config, payload);
}
export function addModel(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.ADD_MODEL, config, payload);
}
export function updateModel(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_MODEL, config, payload);
}
export function getVariations(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_VARIATIONS, config, params);
}
export function getSizeChartList(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SIZE_CHART_LIST, config, params);
}
export function getSizeChartDetail(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SIZE_CHART_DETAIL, config, params);
}
export function getRecommendAttribute(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_RECOMMEND_ATTRIBUTE, config, params);
}
export function getWeightRecommendation(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_WEIGHT_RECOMMENDATION, config, params);
}
export function getItemPromotion(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_ITEM_PROMOTION, config, params);
}
export function getBoostedList(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BOOSTED_LIST, config, params);
}
export function boostItem(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.BOOST_ITEM, config, payload);
}
export function getComment(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_COMMENTS, config, params);
}
export function replyComment(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.REPLY_COMMENT, config, payload);
}
export function searchItem(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SEARCH_ITEM, config, payload);
}
export function searchAttributeValueList(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SEARCH_ATTRIBUTE_VALUE_LIST, config, payload);
}
export function getItemViolationInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_ITEM_VIOLATION_INFO, config, params);
}
export function categoryRecommend(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.CATEGORY_RECOMMEND, config, payload);
}
export function registerBrand(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.REGISTER_BRAND, config, payload);
}
export function getKitItemInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_KIT_ITEM_INFO, config, params);
}
export function getKitItemLimit(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_KIT_ITEM_LIMIT, config);
}
export function addKitItem(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.ADD_KIT_ITEM, config, payload);
}

// ---------------------------------------------------------------------------
// Order
// ---------------------------------------------------------------------------

export function getShipmentList(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SHIPMENT_LIST, config, params);
}
export function splitOrder(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SPLIT_ORDER, config, payload);
}
export function unsplitOrder(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UNSPLIT_ORDER, config, payload);
}
export function cancelOrder(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.CANCEL_ORDER, config, payload);
}
export function setNote(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SET_NOTE, config, payload);
}
export function handleBuyerCancellation(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.HANDLE_BUYER_CANCELLATION, config, payload);
}
export function getEstimateCancelValue(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_ESTIMATE_CANCEL_VALUE, config, params);
}
export function getBookingList(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BOOKING_LIST, config, params);
}
export function getBookingDetail(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BOOKING_DETAIL, config, params);
}
export function getPendingBuyerInvoiceOrderList(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_PENDING_BUYER_INVOICE_ORDER_LIST, config, params);
}
export function getBuyerInvoiceInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BUYER_INVOICE_INFO, config, params);
}
export function uploadInvoiceDoc(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPLOAD_INVOICE_DOC, config, payload);
}
export function downloadInvoiceDoc(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.DOWNLOAD_INVOICE_DOC, config, params);
}
export function generateFbsInvoices(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.GENERATE_FBS_INVOICES, config, payload);
}
export function getFbsInvoicesResult(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_FBS_INVOICES_RESULT, config, params);
}
export function downloadFbsInvoices(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.DOWNLOAD_FBS_INVOICES, config, params);
}
export function handlePrescriptionCheck(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.HANDLE_PRESCRIPTION_CHECK, config, payload);
}

// ---------------------------------------------------------------------------
// Logistics
// ---------------------------------------------------------------------------

export function getAddressList(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.ADDRESS_LIST, config);
}
export function setAddressConfig(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SET_ADDRESS_CONFIG, config, payload);
}
export function updateAddress(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_ADDRESS, config, payload);
}
export function getTrackingInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.TRACKING_INFO, config, params);
}
export function getShippingDocumentDataInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SHIPPING_INFO, config, params);
}
export function getMassShippingParameter(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.GET_MASS_SHIPPING_PARAMETER, config, payload);
}
export function massShipOrder(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.MASS_SHIP_ORDER, config, payload);
}
export function batchShipOrder(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.BATCH_SHIP_ORDER, config, payload);
}
export function updateShippingOrder(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_SHIPPING_ORDER, config, payload);
}
export function updateTrackingStatus(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_TRACKING_STATUS, config, payload);
}
export function getOperatingHours(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_OPERATING_HOURS, config, params);
}
export function getOperatingHourRestrictions(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_OPERATING_HOUR_RESTRICTIONS, config);
}
export function updateOperatingHours(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_OPERATING_HOURS, config, payload);
}
export function createShippingDocumentJob(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.CREATE_SHIPPING_DOCUMENT_JOB, config, payload);
}
export function getShippingDocumentJobStatus(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SHIPPING_DOCUMENT_JOB_STATUS, config, params);
}
export function downloadShippingDocumentJob(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.DOWNLOAD_SHIPPING_DOCUMENT_JOB, config, params);
}
export function getBookingShippingParameter(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BOOKING_SHIPPING_PARAMETER, config, params);
}
export function shipBooking(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SHIP_BOOKING, config, payload);
}
export function getBookingShippingDocumentParameter(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.GET_BOOKING_SHIPPING_DOCUMENT_PARAMETER, config, payload);
}
export function createBookingShippingDocument(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.CREATE_BOOKING_SHIPPING_DOCUMENT, config, payload);
}
export function getBookingShippingDocumentResult(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.GET_BOOKING_SHIPPING_DOCUMENT_RESULT, config, payload);
}
export function getBookingShippingDocumentDataInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BOOKING_SHIPPING_DOCUMENT_DATA_INFO, config, params);
}
export function getBookingTrackingInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BOOKING_TRACKING_INFO, config, params);
}
export function downloadBookingShippingDocument(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.DOWNLOAD_BOOKING_SHIPPING_DOCUMENT, config, payload);
}
export function updateSelfCollectionOrderLogistics(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_SELF_COLLECTION_ORDER_LOGISTICS, config, payload);
}
export function batchUpdateTpfWarehouseTrackingStatus(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.BATCH_UPDATE_TPF_WAREHOUSE_TRACKING_STATUS, config, payload);
}

// ---------------------------------------------------------------------------
// Returns
// ---------------------------------------------------------------------------

export function confirmReturn(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.RETURN_CONFIRM, config, payload);
}
export function offerReturn(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.RETURN_OFFER, config, payload);
}
export function acceptReturnOffer(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.RETURN_ACCEPT_OFFER, config, payload);
}
export function cancelReturnDispute(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.RETURN_CANCEL_DISPUTE, config, payload);
}
export function uploadReturnShippingProof(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.RETURN_UPLOAD_SHIPPING_PROOF, config, payload);
}
export function getReturnShippingCarrier(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.RETURN_SHIPPING_CARRIER, config, params);
}
export function getReturnReverseTrackingInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.RETURN_REVERSE_TRACKING_INFO, config, params);
}

// ---------------------------------------------------------------------------
// Payment
// ---------------------------------------------------------------------------

export function getIncomeStatement(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_INCOME_STATEMENT, config, params);
}
export function generateIncomeStatement(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.GENERATE_INCOME_STATEMENT, config, payload);
}
export function getPayoutDetail(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_PAYOUT_DETAIL, config, params);
}
export function getBillingTransactionInfo(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BILLING_TRANSACTION_INFO, config, params);
}
export function getPaymentMethodList(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_PAYMENT_METHOD_LIST, config, params);
}
export function getShopInstallmentStatus(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SHOP_INSTALLMENT_STATUS, config);
}
export function setShopInstallmentStatus(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SET_SHOP_INSTALLMENT_STATUS, config, payload);
}
export function getItemInstallmentStatus(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_ITEM_INSTALLMENT_STATUS, config, params);
}
export function setItemInstallmentStatus(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SET_ITEM_INSTALLMENT_STATUS, config, payload);
}

// ---------------------------------------------------------------------------
// Shop
// ---------------------------------------------------------------------------

export function updateProfile(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.UPDATE_PROFILE, config, payload);
}
export function getWarehouseDetail(params: Params, config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_WAREHOUSE_DETAIL, config, params);
}
export function getShopHolidayMode(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SHOP_HOLIDAY_MODE, config);
}
export function setShopHolidayMode(payload: Params, config: ShopeeConfig) {
  return shopeePost(SHOPEE_PATH.SET_SHOP_HOLIDAY_MODE, config, payload);
}
export function getShopNotification(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_SHOP_NOTIFICATION, config);
}
export function getAuthorisedResellerBrand(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_AUTHORISED_RESELLER_BRAND, config);
}
export function getBrShopOnboardingInfo(config: ShopeeConfig) {
  return shopeeGet(SHOPEE_PATH.GET_BR_ONSBOARDING_INFO, config);
}
