export * from './api/authorization.api'
export * from './dto'
export * from './common/shipping-print.helper'
export * from './api/shipping-print.api'
export * from './api/logistic.api'
export * from './api/payment.api'
export {
  SHOPEE_ORDER_STATUS,
  SHOPEE_LOGISTICS_STATUS,
  SHOPEE_SHIPPING_DOCUMENT_TYPE,
  SHOPEE_STATUS_SHIPPING_DOCUMENT,
} from './common/constant';
import { ShopeeConfig } from './dto/request/config.request';
import {
  getOrderDetail,
  getOrders,
  getOrdersV2,
  getOrderDetails,
  getPackageNumberDetail,
  searchPackageList,
  cancelOrder,
  handleBuyerCancellation,
} from './api/order.api';
import {
  getProductItemBaseInfo,
  getProductItemList,
  getModelList,
  unListItem,
  updatePrice,
  updateStock,
  addItem,
  getCategory,
  getAttributes,
  getBrandList,
} from './api/product.api';
import { ShopeeResponseOrderDetail } from './dto/response/order.response';
import {
  ShopeeResponseGetAttributes,
  ShopeeResponseGetBrandList,
  ShopeeResponseGetCategories,
  ShopeeResponseProductBaseItemInfo,
  ShopeeResponseUnlistItem,
  ShopeeResponseUpdatePrice,
  ShopeeResponseUpdateStock,
} from './dto/response/product.response';
import {
  createShippingDocument,
  downloadShippingDocument,
  getShippingDocumentParameter,
  getShippingDocumentResult,
  getChannelList,
  shipOrder,
  shippingParameter,
  getTrackingNumber,
  getMassTrackingNumber,
  getTrackingInfo,
  getAddressList,
} from './api/logistic.api';
import {
  fetchShopeeBatchShippingDocuments,
  ShopeePrintOrderInput,
  FetchShopeePrintOptions,
  ShopeeBatchPrintResult,
} from './api/shipping-print.api';
import {
  isShopeeOrderPrintable,
  ShopeePrintEligibilityCandidate,
  ShopeePrintEligibilityResult,
} from './common/shipping-print.helper';
import {
  ShopeeDownloadedFile,
  ShopeeResponseCreateShippingDocument,
  ShopeeResponseGetShippingDocumentParameter,
  ShopeeResponseGetShippingDocumentResult,
  ShopeeResponseLogisticChannelList,
  ShopeeResponseShipOrder,
  ShopeeResponseShippingParameter,
} from './dto/response/logistic.reponse';
import {
  convertReturnImage,
  disputeReturn,
  getAvailableSolutions,
  getReturnDetail,
  getReturnDisputeReason,
  getReturnList,
  queryReturnProof,
  uploadReturnProof,
} from './api/return-refund.api';
import {
  generateIncomeReport,
  getEscrowDetail,
  getEscrowDetailBatch,
  getEscrowList,
  getIncomeDetail,
  getIncomeOverview,
  getIncomeReport,
  getPayoutInfo,
  getWalletTransactionList,
} from './api/payment.api';
import {
  fetchTokenWithAuthCode,
  fetchTokenWithRefreshToken,
  getShopInfo,
  getShopProfile,
} from './api/authorization.api';
import {
  ShopeeRequestCreateShippingDocument,
  ShopeeRequestDownloadShippingDocument,
  ShopeeRequestGetShippingDocumentParameter,
  ShopeeRequestGetShippingDocumentResult,
  ShopeeConvertReturnImageRequest,
  ShopeeDisputeReturnRequest,
  ShopeeGetReturnListRequest,
  ShopeeUploadReturnProofRequest,
  ShopeeResponseDisputeReturn,
  ShopeeResponseGetAvailableSolutions,
  ShopeeResponseRefreshAccessToken,
  ShopeeResponseConvertReturnImage,
  ShopeeResponseGetReturnDetail,
  ShopeeResponseGetReturnDisputeReason,
  ShopeeResponseGetReturnList,
  ShopeeResponseQueryReturnProof,
  ShopeeResponseShopInfo,
  ShopeeResponseShopProfile,
  ShopeeResponseUploadReturnProof,
  ShopeeGetEscrowDetailRequest,
  ShopeeGetEscrowDetailBatchRequest,
  ShopeeGetEscrowListRequest,
  ShopeeGetIncomeOverviewRequest,
  ShopeeGetIncomeDetailRequest,
  ShopeeGenerateIncomeReportRequest,
  ShopeeGetIncomeReportRequest,
  ShopeeGetWalletTransactionListRequest,
  ShopeeGetPayoutInfoRequest,
  ShopeeResponseGetEscrowDetail,
  ShopeeResponseGetEscrowDetailBatch,
  ShopeeResponseGetEscrowList,
  ShopeeResponseGetIncomeOverview,
  ShopeeResponseGetIncomeDetail,
  ShopeeResponseGenerateIncomeReport,
  ShopeeResponseGetIncomeReport,
  ShopeeResponseGetWalletTransactionList,
  ShopeeResponseGetPayoutInfo,
} from './dto';

export class ShopeeModule {
  private readonly config: ShopeeConfig;
  constructor(config: ShopeeConfig) {
    this.config = config;
  }

  setConfig(config: ShopeeConfig) {
    this.config.accessToken = config.accessToken;
    this.config.refreshToken = config.refreshToken;
  }

  getConfig() {
    return this.config;
  }

  async getOrders(beforeMinutes: number): Promise<any> {
    return await getOrders(beforeMinutes, this.config);
  }

  async getOrdersV2(timeFrom: number, timeTo: number): Promise<any> {
    return await getOrdersV2(this.config, timeFrom, timeTo);
  }

  async getOrderDetail(orderNumber: string): Promise<ShopeeResponseOrderDetail> {
    return await getOrderDetail(orderNumber, this.config);
  }

  async getOrderDetails(orderSns: string[]): Promise<ShopeeResponseOrderDetail> {
    return await getOrderDetails(orderSns, this.config);
  }

  async getPackageNumberDetail(packageNumbers: string[]): Promise<any> {
    return await getPackageNumberDetail(packageNumbers, this.config);
  }

  async searchPackageList(body: any): Promise<any> {
    return await searchPackageList(this.config, body);
  }

  async cancelOrder(
    orderSn: string,
    cancelReason: string,
    itemList: Array<{ item_id: number; model_id: number }>,
  ): Promise<any> {
    return await cancelOrder(orderSn, cancelReason, itemList, this.config);
  }

  async handleBuyerCancellation(orderSn: string, operation: 'ACCEPT' | 'REJECT'): Promise<any> {
    return await handleBuyerCancellation(orderSn, operation, this.config);
  }

  async getProductItemList(): Promise<any> {
    return await getProductItemList(this.config);
  }

  async getModelList(itemId: number | string): Promise<any> {
    return await getModelList(this.config, itemId);
  }

  async getProductItemBaseInfo(itemIds: string[]): Promise<ShopeeResponseProductBaseItemInfo> {
    return await getProductItemBaseInfo(itemIds, this.config);
  }

  async updateStock(itemId: number, stock: number, modelId: number = 0): Promise<ShopeeResponseUpdateStock> {
    return await updateStock(itemId, modelId, stock, this.config);
  }

  async unListItem(itemId: string, statusUnlist: boolean): Promise<ShopeeResponseUnlistItem> {
    return await unListItem(itemId, statusUnlist, this.config);
  }

  async updatePrice(itemId: string, price: number, modelId: number = 0): Promise<ShopeeResponseUpdatePrice> {
    return await updatePrice(itemId, price, this.config, modelId);
  }

  async addItem(body: any): Promise<any> {
    return await addItem(body, this.config);
  }

  async getChannelList(): Promise<ShopeeResponseLogisticChannelList> {
    return await getChannelList(this.config);
  }

  async fetchToken(authCode: string): Promise<any> {
    return await fetchTokenWithAuthCode(authCode, this.config);
  }

  async getCategory(): Promise<ShopeeResponseGetCategories> {
    return await getCategory(this.config);
  }

  async getAttributes(categoryId: number): Promise<ShopeeResponseGetAttributes> {
    return await getAttributes(categoryId, this.config);
  }

  async getBrandList(categoryId: number): Promise<ShopeeResponseGetBrandList> {
    return await getBrandList(categoryId, this.config);
  }

  async shippingParameter(orderNumber: string): Promise<ShopeeResponseShippingParameter> {
    return await shippingParameter(orderNumber, this.config);
  }

  async shipOrder(orderNumber: string, addressId: number, timeSlot: string): Promise<ShopeeResponseShipOrder> {
    return await shipOrder(orderNumber, addressId, timeSlot, this.config);
  }

  async getTrackingNumber(orderNumber: string): Promise<any> {
    return await getTrackingNumber(orderNumber, this.config);
  }

  async getMassTrackingNumber(packageNumbers: string[]): Promise<any> {
    return await getMassTrackingNumber(packageNumbers, this.config);
  }

  async getTrackingInfo(orderNumber: string, packageNumber?: string): Promise<any> {
    return await getTrackingInfo(orderNumber, this.config, packageNumber);
  }

  async getAddressList(): Promise<any> {
    return await getAddressList(this.config);
  }

  async getShippingDocumentParameter(
    payload: ShopeeRequestGetShippingDocumentParameter,
  ): Promise<ShopeeResponseGetShippingDocumentParameter> {
    return await getShippingDocumentParameter(payload, this.config);
  }

  async createShippingDocument(
    payload: ShopeeRequestCreateShippingDocument,
  ): Promise<ShopeeResponseCreateShippingDocument | any> {
    return await createShippingDocument(payload, this.config);
  }

  async getShippingDocumentResult(
    payload: ShopeeRequestGetShippingDocumentResult,
  ): Promise<ShopeeResponseGetShippingDocumentResult | any> {
    return await getShippingDocumentResult(payload, this.config);
  }

  async downloadShippingDocument(
    payload: ShopeeRequestDownloadShippingDocument,
  ): Promise<ShopeeDownloadedFile | any> {
    return await downloadShippingDocument(payload, this.config);
  }

  async getBatchShippingDocuments(
    orders: ShopeePrintOrderInput[],
    options?: FetchShopeePrintOptions,
  ): Promise<ShopeeBatchPrintResult> {
    return await fetchShopeeBatchShippingDocuments(orders, this.config, options);
  }

  isOrderPrintable(
    order: ShopeePrintEligibilityCandidate,
    allowReprint?: boolean,
  ): ShopeePrintEligibilityResult {
    return isShopeeOrderPrintable(order, allowReprint);
  }

  async refreshToken(): Promise<ShopeeResponseRefreshAccessToken> {
    return await fetchTokenWithRefreshToken(this.config);
  }

  async getProfile(): Promise<ShopeeResponseShopProfile> {
    return await getShopProfile(this.config);
  }

  async getShopInfo(): Promise<ShopeeResponseShopInfo> {
    return await getShopInfo(this.config);
  }

  async getReturnList(params: ShopeeGetReturnListRequest): Promise<ShopeeResponseGetReturnList> {
    return await getReturnList(this.config, params);
  }

  async getReturnDetail(returnSn: string): Promise<ShopeeResponseGetReturnDetail> {
    return await getReturnDetail(this.config, returnSn);
  }

  async getReturnDisputeReason(
    returnSn: string,
  ): Promise<ShopeeResponseGetReturnDisputeReason> {
    return await getReturnDisputeReason(this.config, returnSn);
  }

  async getAvailableSolutions(
    returnSn: string,
  ): Promise<ShopeeResponseGetAvailableSolutions> {
    return await getAvailableSolutions(this.config, returnSn);
  }

  async queryReturnProof(
    returnSn: string,
  ): Promise<ShopeeResponseQueryReturnProof> {
    return await queryReturnProof(this.config, returnSn);
  }

  async convertReturnImage(params: ShopeeConvertReturnImageRequest): Promise<ShopeeResponseConvertReturnImage> {
    return await convertReturnImage(this.config, params);
  }

  async uploadReturnProof(
    params: ShopeeUploadReturnProofRequest,
  ): Promise<ShopeeResponseUploadReturnProof> {
    return await uploadReturnProof(this.config, params);
  }

  async disputeReturn(
    params: ShopeeDisputeReturnRequest,
  ): Promise<ShopeeResponseDisputeReturn> {
    return await disputeReturn(this.config, params);
  }

  async getEscrowDetail(
    params: ShopeeGetEscrowDetailRequest,
  ): Promise<ShopeeResponseGetEscrowDetail> {
    return await getEscrowDetail(params, this.config);
  }

  async getEscrowDetailBatch(
    params: ShopeeGetEscrowDetailBatchRequest,
  ): Promise<ShopeeResponseGetEscrowDetailBatch> {
    return await getEscrowDetailBatch(params, this.config);
  }

  async getEscrowList(
    params: ShopeeGetEscrowListRequest,
  ): Promise<ShopeeResponseGetEscrowList> {
    return await getEscrowList(params, this.config);
  }

  async getIncomeOverview(
    params: ShopeeGetIncomeOverviewRequest = {},
  ): Promise<ShopeeResponseGetIncomeOverview> {
    return await getIncomeOverview(params, this.config);
  }

  async getIncomeDetail(
    params: ShopeeGetIncomeDetailRequest,
  ): Promise<ShopeeResponseGetIncomeDetail> {
    return await getIncomeDetail(params, this.config);
  }

  async generateIncomeReport(
    params: ShopeeGenerateIncomeReportRequest,
  ): Promise<ShopeeResponseGenerateIncomeReport> {
    return await generateIncomeReport(params, this.config);
  }

  async getIncomeReport(
    params: ShopeeGetIncomeReportRequest,
  ): Promise<ShopeeResponseGetIncomeReport> {
    return await getIncomeReport(params, this.config);
  }

  async getWalletTransactionList(
    params: ShopeeGetWalletTransactionListRequest,
  ): Promise<ShopeeResponseGetWalletTransactionList> {
    return await getWalletTransactionList(params, this.config);
  }

  async getPayoutInfo(
    params: ShopeeGetPayoutInfoRequest,
  ): Promise<ShopeeResponseGetPayoutInfo> {
    return await getPayoutInfo(params, this.config);
  }
}
