enum PRODUCT_STATUS {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DELETED = 'deleted',
}

enum REVERSE_STATUS {
  REQUEST_INITIATE = 'REQUEST_INITIATE',
  REQUEST_REJECT = 'REQUEST_REJECT',
  REQUEST_CANCEL = 'REQUEST_CANCEL',
  CANCEL_SUCCESS = 'CANCEL_SUCCESS',
  REFUND_PENDING = 'REFUND_PENDING',
  REFUND_AUTHORIZED = 'REFUND_AUTHORIZED',
  REFUND_SUCCESS = 'REFUND_SUCCESS',
  REFUND_REJECT = 'REFUND_REJECT',
  REQUEST_COMPLETE = 'REQUEST_COMPLETE',
  SELLER_AGREE_RETURN = 'SELLER_AGREE_RETURN',
  SELLER_REJECT_RETURN = 'SELLER_REJECT_RETURN',
  BUYER_RETURN_ITEM = 'BUYER_RETURN_ITEM',
  SELLER_AGREE_REFUND = 'SELLER_AGREE_REFUND',
  SELLER_REJECT_REFUND = 'SELLER_REJECT_REFUND',
  CS_APPROVING = 'CS_APPROVING',
  AGREE_CANCEL_ORDER = 'AGREE_CANCEL_ORDER',
  REJECT_CANCEL_ORDER = 'REJECT_CANCEL_ORDER',
}

enum ORDER_STATUS {
  UNPAID = 'UNPAID',
  PENDING = 'PENDING',
  PACKED = 'PACKED',
  READY_TO_SHIP = 'READY_TO_SHIP',
  READY_TO_SHIP_PENDING = 'READY_TO_SHIP_PENDING',
  SHIPPED = 'SHIPPED',
  FAILED_DELIVERY = 'FAILED_DELIVERY',
  DELIVERED = 'DELIVERED',
  CONFIRMED = 'CONFIRMED',
  LOST_BY_3PL = 'LOST_BY_3PL',
  DAMAGED_BY_3PL = 'DAMAGED_BY_3PL',
  RETURNED = 'RETURNED',
  CANCELED = 'CANCELED',
  SHIPPED_BACK = 'SHIPPED_BACK',
  SHIPPED_BACK_SUCCESS = 'SHIPPED_BACK_SUCCESS',
  SHIPPED_BACK_FAILED = 'SHIPPED_BACK_FAILED',
  PACKED_SCRAPPED = 'PACKED_SCRAPPED',
}

enum WEBHOOK_TYPE {
  ORDER = 0,
  AUTH_EXPIRE = 8,
  REVERSE = 10,
  FULFILLMENT = 14,
  PRODUCT = 21,
}

const BUYER_USERNAME = 'Khách hàng đánh giá';
const MAX_RANGE_CAN_BE_REVIEW = 12; //WEEK
const TIME_RANGE_EXCEED = 7; //DAYS
const END_POINT = 'https://api.lazada.vn/rest';
const END_POINT_AUTH = 'https://auth.lazada.com/oauth/authorize';
const END_POINT_TOKEN = 'https://auth.lazada.com/rest';
const ALGORITHM = 'sha256';
const DIGEST = 'hex';
const DROP_SHIP = 'dropship';

/**
 * Lazada operates separate regional REST hosts. The host must match the
 * seller's marketplace (or the country of the store for cross-border sellers).
 */
const REGION_END_POINTS: Record<string, string> = {
  vn: 'https://api.lazada.vn/rest',
  sg: 'https://api.lazada.sg/rest',
  my: 'https://api.lazada.com.my/rest',
  th: 'https://api.lazada.co.th/rest',
  ph: 'https://api.lazada.com.ph/rest',
  id: 'https://api.lazada.co.id/rest',
};

/** Auth/token paths always hit the central auth host, never a regional host. */
const AUTH_PATHS = ['/auth/token/create', '/auth/token/refresh'];

enum PATH {
  // Auth / system
  FETCH_TOKEN = '/auth/token/create',
  REFRESH_TOKEN = '/auth/token/refresh',

  // Product
  PRODUCT_GET = '/products/get',
  PRODUCT_ITEM_GET = '/product/item/get',
  CREATE_PRODUCT = '/product/create',
  UPDATE_PRODUCT = '/product/update',
  UPDATE_PRICE = '/product/price_quantity/update',
  UPDATE_SELLABLE_QUANTITY = '/product/stock/sellable/update',
  ADJUST_SELLABLE_QUANTITY = '/product/stock/sellable/adjust',
  DEACTIVATE_PRODUCT = '/product/deactivate',
  REMOVE_PRODUCT = '/product/remove',
  QC_STATUS_GET = '/product/qc/status/get',
  SELLER_ITEM_LIMIT = '/product/seller/item/limit',
  CATEGORY_TREE = '/category/tree/get',
  CATEGORY_ATTRIBUTES = '/category/attributes/get',
  CATEGORY_SUGGESTION = '/product/category/suggestion/get',
  CATEGORY_BRANDS = '/category/brands/query',
  IMAGE_MIGRATE = '/image/migrate',
  IMAGES_MIGRATE = '/images/migrate',
  IMAGE_UPLOAD = '/image/upload',
  IMAGE_RESPONSE = '/image/response/get',
  IMAGES_SET = '/images/set',

  // Order
  ORDERS_GET = '/orders/get',
  SINGLE_ORDER_GET = '/order/get',
  SINGLE_ORDER_ITEM_GET = '/order/items/get',
  ORDERS_ITEMS_GET = '/orders/items/get',
  ORDER_DOCUMENT_GET = '/order/document/get',
  ORDER_CANCEL = '/order/cancel',
  ORDER_CANCEL_VALIDATE = '/order/reverse/cancel/validate',
  ORDER_FAILURE_REASON_GET = '/order/failure_reason/get',
  ORDER_INVOICE_NUMBER_SET = '/order/invoice_number/set',

  // Fulfillment / logistics
  FULFILL_PACK = '/order/fulfill/pack',
  READY_TO_SHIP = '/order/package/rts',
  RECREATE_PACKAGE = '/order/package/repack',
  SHIPMENT_PROVIDERS = '/order/shipment/providers/get',
  SHIPPING_LABEL_V2 = '/order/package/document/get',
  SHIPPING_LABEL_GET = '/order/document/awb/pdf/get',
  CONFIRM_DELIVERY_DBS = '/order/package/sof/delivered',
  FAILED_DELIVERY_DBS = '/order/package/sof/failed_delivery',
  PACKAGE_STATUS_UPDATE_DBS = '/order/package/sof/status/update',
  DELIVER_DIGITAL = '/order/digital/delivered',
  TRACE_ORDER = '/logistic/order/trace',
  // Legacy aliases kept for backwards compatibility.
  SET_STATUS_TO_PACKED_BY_MARKETPLACE = '/order/pack',

  // Return / refund
  REVERSE_LIST = '/reverse/getreverseordersforseller',
  REVERSE_DETAIL = '/order/reverse/return/detail/list',
  REVERSE_HISTORY = '/order/reverse/return/history/list',
  REVERSE_REASON_LIST = '/order/reverse/reason/list',
  REVERSE_RETURN_UPDATE = '/order/reverse/return/update',
  REVERSE_CANCEL_CREATE = '/order/reverse/cancel/create',
  REVERSE_CANCEL_DECIDE = '/order/reverse/cancel/seller/decide',
  REVERSE_ONLY_REFUND_DECIDE = '/order/reverse/onlyrefund/seller/decide',

  // Finance
  PAYOUT_STATUS = '/finance/payout/status/get',
  TRANSACTION_DETAILS = '/finance/transaction/details/get',
  ACCOUNT_TRANSACTIONS = '/finance/transaction/accountTransactions/query',
  LOGISTICS_FEE_DETAIL = '/lbs/slb/queryLogisticsFeeDetail',

  // Seller / shop
  GET_SELLER = '/seller/get',
  WAREHOUSE_LIST = '/rc/warehouse/get',
  WAREHOUSE_DETAIL = '/rc/warehouse/detail/get',
  PICKUP_STORE_LIST = '/rc/store/list/get',

  // Misc legacy
  REVERSE_LIST_LEGACY = '/reverse/getreverseordersforseller',
  SHIPPING_LABEL_GET_LEGACY = '/order/document/awb/pdf/get',
  STREAM_S3 = '/stream-s3',
  HISTORY_REVIEW = '/review/seller/history/list',
  REVIEW_LIST = '/review/seller/list/v2',
}

enum CODE {
  SUCCESS = '0',
}

export {
  PRODUCT_STATUS as LAZADA_PRODUCT_STATUS,
  REVERSE_STATUS as LAZADA_REVERSE_STATUS,
  ORDER_STATUS as LAZADA_ORDER_STATUS,
  PATH as LAZADA_PATH,
  CODE as LAZADA_CODE,
  WEBHOOK_TYPE as LAZADA_WEBHOOK_TYPE,
  END_POINT as LZD_END_POINT,
  END_POINT_AUTH as LZD_END_POINT_AUTH,
  END_POINT_TOKEN as LZD_END_POINT_TOKEN,
  REGION_END_POINTS as LZD_REGION_END_POINTS,
  AUTH_PATHS as LZD_AUTH_PATHS,
  ALGORITHM as LZD_ALGORITHM,
  DIGEST as LZD_DIGEST,
  DROP_SHIP as LZD_DROP_SHIP,
  BUYER_USERNAME as LZD_BUYER_USERNAME,
  TIME_RANGE_EXCEED as LZD_TIME_RANGE_EXCEED,
  MAX_RANGE_CAN_BE_REVIEW as LZD_MAX_RANGE_CAN_BE_REVIEW,
};
