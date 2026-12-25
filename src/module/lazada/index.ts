import { fetchTokenWithAuthCode, generateAuthLink, refreshToken } from './api/authorization.api';
import {
  cancelOrder,
  getDocument,
  getFailureReasons,
  getMultipleOrderItems,
  getOrderById,
  getOrderItems,
  getOrders,
  getOrdersBeforeSomeDay,
  orderCancelValidate,
  setInvoiceNumber,
  LazadaGetOrdersParams,
} from './api/order.api';
import {
  confirmDeliveryForDBS,
  deliverDigital,
  failedDeliveryForDBS,
  getShipmentProviders,
  packOrder,
  packageStatusUpdateForDBS,
  printAWB,
  printAWBV1,
  readyToShip,
  recreatePackage,
} from './api/fulfillment.api';
import { traceOrder } from './api/logistics.api';
import {
  getReverseOrderDetail,
  getReverseOrderHistoryList,
  getReverseOrderReasonList,
  getReverseOrdersForSeller,
  initReverseOrderCancel,
  initReverseOrderCancelDecide,
  reverseOrderOnlyRefundDecide,
  reverseOrderReturnUpdate,
} from './api/return-refund.api';
import {
  getPayoutStatus,
  queryAccountTransactions,
  queryLogisticsFeeDetail,
  queryTransactionDetails,
} from './api/finance.api';
import {
  adjustSellableQuantity,
  createProduct,
  deactivateProduct,
  getBrandByPages,
  getCategoryAttributes,
  getCategorySuggestion,
  getCategoryTree,
  getImageResponse,
  getProductItem,
  getProducts,
  getProductsPage,
  getQcStatus,
  getSellerItemLimit,
  migrateImage,
  migrateImages,
  removeProduct,
  setImages,
  updatePrice,
  updatePriceQuantity,
  updateProduct,
  updateSellableQuantity,
  updateStatusProduct,
  LazadaGetProductsParams,
} from './api/product.api';
import {
  getPickUpStoreList,
  getSeller,
  getSellerMetricsById,
  getSellerPerformance,
  getWarehouseBySellerId,
  queryWarehouseDetailInfoBySellerId,
} from './api/seller.api';
import { LazadaConfig } from './dto/request/config.request';
import { LZD_UPDATE_SELLABLE_QUANTITY, LZD_UPDATE_STATUS_PRODUCT } from './dto/request/product.request';
import {
  LazadaCountryUserInfo,
  LazadaResponseAccessToken,
  LazadaResponseGetSeller,
} from './dto/response/config.response';
import { LazadaApiError, callLazadaApi, createSignature, resolveEndPoint } from './common/helper';
import {
  LazadaGetMultipleOrderItemsResponse,
  LazadaGetOrdersResponse,
  LazadaOrder,
  LazadaOrderItem,
  LazadaResponsePackOrder,
  LazadaResponseRTSOrder,
  LazadaResponseTraceOrder,
} from './dto/response/order.response';

export * from './common/constant';
export { formatLazadaDate } from './api/order.api';
export type {
  LazadaGetOrdersParams,
} from './api/order.api';
export type { LazadaPackReq, LazadaPackOrderItem } from './api/fulfillment.api';
export type { LazadaReverseOrdersParams } from './api/return-refund.api';
export type {
  LazadaGetProductsParams,
  LazadaPriceQuantitySku,
} from './api/product.api';
export {
  LazadaApiError,
  callLazadaApi,
  createSignature,
  resolveEndPoint,
};
export type {
  LazadaConfig,
  LazadaResponseAccessToken,
  LazadaResponseGetSeller,
  LazadaCountryUserInfo,
  LazadaGetOrdersResponse,
  LazadaGetMultipleOrderItemsResponse,
  LazadaOrder,
  LazadaOrderItem,
  LazadaResponsePackOrder,
  LazadaResponseRTSOrder,
  LazadaResponseTraceOrder,
};

export class LazadaModule {
  private config: LazadaConfig;

  constructor(config: LazadaConfig) {
    this.config = config;
  }

  setConfig(config: Partial<LazadaConfig>) {
    this.config = { ...this.config, ...config };
  }

  getConfig(): LazadaConfig {
    return this.config;
  }

  // -------------------------------------------------------------------------
  // Authorization
  // -------------------------------------------------------------------------

  generateAuthLink(redirectURL: string, state?: string) {
    return generateAuthLink(redirectURL, this.config.appKey, state);
  }

  async fetchLazadaTokenWithAuthCode(authCode: string): Promise<LazadaResponseAccessToken> {
    return fetchTokenWithAuthCode(authCode, this.config);
  }

  async refreshTokenLazada(): Promise<LazadaResponseAccessToken> {
    return refreshToken(this.config);
  }

  // -------------------------------------------------------------------------
  // Orders
  // -------------------------------------------------------------------------

  async getOrders(params: LazadaGetOrdersParams = {}): Promise<LazadaGetOrdersResponse> {
    return getOrders(this.config, params);
  }

  async getOrder(orderId: string | number): Promise<any> {
    return getOrderById(this.config, orderId);
  }

  async getOrderItems(orderId: string | number): Promise<{ code: string; data?: LazadaOrderItem[] }> {
    return getOrderItems(this.config, orderId);
  }

  async getMultipleOrderItems(orderIds: Array<string | number>): Promise<LazadaGetMultipleOrderItemsResponse> {
    return getMultipleOrderItems(this.config, orderIds);
  }

  async getDocument(payload: { doc_type: string; order_item_ids: string | Array<string | number> }): Promise<any> {
    return getDocument(this.config, payload);
  }

  async setInvoiceNumber(payload: { order_item_id: string | number; invoice_number: string }): Promise<any> {
    return setInvoiceNumber(this.config, payload);
  }

  async cancelOrder(payload: Record<string, any>): Promise<any> {
    return cancelOrder(this.config, payload);
  }

  async orderCancelValidate(payload: { order_id: string | number; order_item_id_list: Array<string | number> }): Promise<any> {
    return orderCancelValidate(this.config, payload);
  }

  async getFailureReasons(payload: Record<string, any> = {}): Promise<any> {
    return getFailureReasons(this.config, payload);
  }

  // Legacy aliases
  async getLazadaOrdersBeforeSomeDay() {
    return getOrdersBeforeSomeDay(this.config);
  }

  async getLazadaOrderDetail(orderId: string | number) {
    return getOrderById(this.config, orderId);
  }

  // -------------------------------------------------------------------------
  // Fulfillment / logistics
  // -------------------------------------------------------------------------

  async packOrder(packReq: any): Promise<any> {
    return packOrder(this.config, packReq);
  }

  async recreatePackage(rePackReq: any): Promise<any> {
    return recreatePackage(this.config, rePackReq);
  }

  async readyToShip(readyToShipReq: any): Promise<any> {
    return readyToShip(this.config, readyToShipReq);
  }

  async printAWB(getDocumentReq: any): Promise<any> {
    return printAWB(this.config, getDocumentReq);
  }

  async printAWBV1(payload: { order_id: string | number; package_id: string }): Promise<any> {
    return printAWBV1(this.config, payload);
  }

  async getShipmentProviders(payload: any): Promise<any> {
    return getShipmentProviders(this.config, payload);
  }

  async traceOrder(payload: any): Promise<any> {
    return traceOrder(this.config, payload);
  }

  async confirmDeliveryForDBS(payload: any): Promise<any> {
    return confirmDeliveryForDBS(this.config, payload);
  }

  async failedDeliveryForDBS(payload: any): Promise<any> {
    return failedDeliveryForDBS(this.config, payload);
  }

  async deliverDigital(payload: any): Promise<any> {
    return deliverDigital(this.config, payload);
  }

  async packageStatusUpdateForDBS(payload: any): Promise<any> {
    return packageStatusUpdateForDBS(this.config, payload);
  }

  // -------------------------------------------------------------------------
  // Return / refund
  // -------------------------------------------------------------------------

  async getReverseOrdersForSeller(params: any): Promise<any> {
    return getReverseOrdersForSeller(this.config, params);
  }

  async getReverseOrderDetail(reverseOrderId: string | number): Promise<any> {
    return getReverseOrderDetail(this.config, reverseOrderId);
  }

  async getReverseOrderHistoryList(payload: any): Promise<any> {
    return getReverseOrderHistoryList(this.config, payload);
  }

  async getReverseOrderReasonList(reverseOrderLineId: string | number): Promise<any> {
    return getReverseOrderReasonList(this.config, reverseOrderLineId);
  }

  async reverseOrderReturnUpdate(payload: any): Promise<any> {
    return reverseOrderReturnUpdate(this.config, payload);
  }

  async initReverseOrderCancel(payload: any): Promise<any> {
    return initReverseOrderCancel(this.config, payload);
  }

  async initReverseOrderCancelDecide(payload: any): Promise<any> {
    return initReverseOrderCancelDecide(this.config, payload);
  }

  async reverseOrderOnlyRefundDecide(payload: any): Promise<any> {
    return reverseOrderOnlyRefundDecide(this.config, payload);
  }

  // -------------------------------------------------------------------------
  // Finance
  // -------------------------------------------------------------------------

  async getPayoutStatus(payload: { created_after: string }): Promise<any> {
    return getPayoutStatus(this.config, payload);
  }

  async queryTransactionDetails(payload: any): Promise<any> {
    return queryTransactionDetails(this.config, payload);
  }

  async queryAccountTransactions(payload: any): Promise<any> {
    return queryAccountTransactions(this.config, payload);
  }

  async queryLogisticsFeeDetail(payload: any): Promise<any> {
    return queryLogisticsFeeDetail(this.config, payload);
  }

  // -------------------------------------------------------------------------
  // Product
  // -------------------------------------------------------------------------

  async getProductsPage(params: LazadaGetProductsParams = {}): Promise<any> {
    return getProductsPage(this.config, params);
  }

  async getProducts(params: LazadaGetProductsParams = {}): Promise<any[]> {
    return getProducts(this.config, params);
  }

  async getProductItem(itemId: string | number): Promise<any> {
    return getProductItem(this.config, itemId);
  }

  async updateSellableQuantity(itemId: string | number, payload: LZD_UPDATE_SELLABLE_QUANTITY) {
    return updateSellableQuantity(this.config, itemId, [payload]);
  }

  async adjustSellableQuantity(itemId: string | number, payload: LZD_UPDATE_SELLABLE_QUANTITY) {
    return adjustSellableQuantity(this.config, itemId, [payload]);
  }

  async updateStatusProduct(itemId: string | number, payload: LZD_UPDATE_STATUS_PRODUCT) {
    return updateStatusProduct(this.config, itemId, [payload]);
  }

  async updatePriceLazada(itemId: string | number, payload: any) {
    return updatePrice(this.config, itemId, [payload]);
  }

  async updatePriceQuantity(payload: any): Promise<any> {
    return updatePriceQuantity(this.config, payload);
  }

  async updateProduct(payload: any): Promise<any> {
    return updateProduct(this.config, payload);
  }

  async removeProduct(payload: any): Promise<any> {
    return removeProduct(this.config, payload);
  }

  async deactivateProduct(payload: any): Promise<any> {
    return deactivateProduct(this.config, payload);
  }

  async getQcStatus(payload: Record<string, any> = {}): Promise<any> {
    return getQcStatus(this.config, payload);
  }

  async getSellerItemLimit(): Promise<any> {
    return getSellerItemLimit(this.config);
  }

  async getCategoryTree(payload: Record<string, any> = {}) {
    return getCategoryTree(this.config, payload);
  }

  async getCategorySuggestion(productName: string) {
    return getCategorySuggestion(this.config, productName);
  }

  async getCategoryAttributes(categoryId: string | number) {
    return getCategoryAttributes(this.config, categoryId);
  }

  async getLazadaBrands() {
    return getBrandByPages(this.config);
  }

  async createLazadaProduct(payload: any) {
    return createProduct(payload, this.config);
  }

  async migrateImage(payload: Record<string, any>) {
    return migrateImage(this.config, payload);
  }

  async migrateImages(payload: Record<string, any>) {
    return migrateImages(this.config, payload);
  }

  async setImages(payload: Record<string, any>) {
    return setImages(this.config, payload);
  }

  async getImageResponse(payload: Record<string, any>) {
    return getImageResponse(this.config, payload);
  }

  // -------------------------------------------------------------------------
  // Seller / shop
  // -------------------------------------------------------------------------

  async getSeller(): Promise<LazadaResponseGetSeller> {
    return getSeller(this.config);
  }

  async getWarehouseBySellerId(payload: Record<string, any> = {}) {
    return getWarehouseBySellerId(this.config, payload);
  }

  async queryWarehouseDetailInfoBySellerId(payload: Record<string, any> = {}) {
    return queryWarehouseDetailInfoBySellerId(this.config, payload);
  }

  async getPickUpStoreList(payload: Record<string, any> = {}) {
    return getPickUpStoreList(this.config, payload);
  }

  async getSellerMetricsById() {
    return getSellerMetricsById(this.config);
  }

  async getSellerPerformance(payload: Record<string, any> = {}) {
    return getSellerPerformance(this.config, payload);
  }
}
