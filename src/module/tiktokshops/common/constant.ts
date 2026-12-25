enum WEBHOOK_TYPE {
  ORDER_STATUS = 1,
  RETURN_STATUS = 2,
  CANCEL_STATUS = 3,
  ADDRESS_UPDATE = 4,
  PACKAGE_UPDATE = 5,
  PRODUCT_STATUS = 6,
  SELLER_DEAUTHORIZE = 7,
  AUTH_EXPIRE = 8,
}

enum PRODUCT_STATUS {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

//staus-product// 1-draft、2-pending、3-failed(initial creation)、4-live、5-seller_deactivated、6-platform_deactivated、7-freeze 8-deleted

enum REVERSE_ORDER_STATUS {
  AFTERSALE_APPLYING = 1,
  AFTERSALE_REJECT_APPLICATION = 2,
  AFTERSALE_RETURNING = 3,
  AFTERSALE_BUYER_SHIPPED = 4,
  AFTERSALE_SELLER_REJECT_RECEIVE = 5,
  AFTERSALE_SUCCESS = 50,
  CANCEL_SUCCESS = 51,
  CLOSED = 99,
  COMPLETE = 100,
}

enum REVERSE_USER {
  BUYER = 1,
  SELLER = 2,
  OPERATOR = 3,
  SYSTEM = 4,
}

enum USER {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  SYSTEM = 'SYSTEM',
}

enum ORDER_STATUS {
  UNPAID = 100,
  ON_HOLD = 105,
  AWAITING_SHIPMENT = 111,
  AWAITING_COLLECTION = 112,
  PARTIALLY_SHIPPING = 114,
  IN_TRANSIT = 121,
  DELIVERED = 122,
  COMPLETED = 130,
  CANCELLED = 140,
}

enum REVERSE_TYPE {
  CANCEL = 1,
  REFUND_ONLY = 2,
  RETURN_AND_REFUND = 3,
  REQUEST_CANCEL = 4,
}

enum REVERSE_EVENT_TYPE {
  ORDER_REQUEST_CANCEL = 'ORDER_REQUEST_CANCEL',
  ORDER_RETURN = 'ORDER_RETURN',
  ORDER_REFUND = 'ORDER_REFUND',
}

const END_POINT = 'https://open-api.tiktokglobalshop.com';
const END_POINT_UAT = 'https://open-api-sandbox.tiktokglobalshop.com';
const END_POINT_AUTH = 'https://auth.tiktok-shops.com';
const END_POINT_AUTH_202502 = 'https://open.tiktokapis.com';
const END_POINT_AUTH_UAT = 'https://auth-sandbox.tiktok-shops.com';
const END_POINT_AUTH_2309 = 'https://services.tiktokshop.com/open/authorize';
const ALGORITHM = 'sha256';
const DIGEST = 'hex';

enum PATH {
  GENERATE_AUTH_LINK = '/oauth/authorize',
  // FETCH_TOKEN_AUTH = "/api/v2/token/get",
  FETCH_TOKEN_AUTH = '/api/token/getAccessToken',
  REFRESH_TOKEN = '/api/token/refreshToken',
  ORDER_DETAIL = '/api/orders/detail/query',
  ORDER_LIST = '/api/orders/search',
  PRODUCT_LIST = '/api/products/search',
  UPDATE_STOCK = '/api/products/stocks',
  SHIP_ORDER = '/api/order/rts',
  GET_AUTHORIZED = '/api/shop/get_authorized_shop',
  SHIPPING_DOCUMENT = '/api/logistics/shipping_document',
  SHIPPING_INFO = '/api/logistics/ship/get',
  FULFILLMENT_DETAIL = '/api/fulfillment/detail',
  PRODUCT_DETAIL = '/api/products/details',
  REVERSE_LIST = '/api/reverse/reverse_order/list',
  ACTIVE_PRODUCT = '/api/products/activate',
  DEACTIVE_PRODUCT = '/api/products/inactivated_products',
  UPDATE_PRICE = '/api/products/prices',
}

enum PATH_202309 {
  GENERATE_AUTH_LINK = '/open',
  FETCH_TOKEN = '/api/v2/token/get',
  REFRESH_TOKEN = '/api/v2/token/refresh',
  AUTHORIZED_SHOP = '/authorization/202309/shops',
  AUTHORIZED_CATEGORY_ASSETS = '/authorization/202405/category_assets',
  ORDER_LIST = '/order/202309/orders/search',
  ORDER_DETAIL = '/order/202309/orders',
  ORDER_DETAIL_V2 = '/order/202507/orders',
  ORDER_PRICE_DETAIL = '/order/202407/orders/{order_id}/price_detail',
  ORDER_EXTERNAL_SEARCH = '/order/202406/orders/external_order_search',
  ORDER_EXTERNAL_ADD = '/order/202406/orders/external_orders',
  ORDER_EXTERNAL_GET = '/order/202406/orders/{order_id}/external_orders',
  PRODUCT_LIST = '/product/202309/products/search',
  PRODUCT_LIST_V2 = '/product/202502/products/search',
  PRODUCT_DETAIL = '/product/202309/products/',
  PRODUCT_EDIT = '/product/202509/products/{product_id}',
  PRODUCT_PARTIAL_EDIT = '/product/202509/products/{product_id}/partial_edit',
  PRODUCT_INVENTORY_SEARCH = '/product/202309/inventory/search',
  PRODUCT_INVENTORY_UPDATE = '/product/202309/products/{product_id}/inventory/update',
  PRODUCT_PRICE_UPDATE = '/product/202309/products/{product_id}/prices/update',
  PRODUCT_CATEGORY_RECOMMEND = '/product/202309/categories/recommend',
  PRODUCT_BRANDS = '/product/202309/brands',
  PRODUCT_FILE_UPLOAD = '/product/202309/files/upload',
  PRODUCT_DIAGNOSES = '/product/202405/products/diagnoses',
  PRODUCT_SEO_WORDS = '/product/202405/products/seo_words',
  PRODUCT_SUGGESTIONS = '/product/202405/products/suggestions',
  PRODUCT_LISTING_PREREQUISITES = '/product/202312/prerequisites',
  PRODUCT_LISTING_CHECK = '/product/202309/products/listing_check',
  GLOBAL_CATEGORIES = '/product/202309/global_categories',
  GLOBAL_ATTRIBUTES = '/product/202309/categories/{category_id}/global_attributes',
  GLOBAL_RULES = '/product/202309/categories/{category_id}/global_rules',
  CATEGORIES = '/product/202309/categories',
  CATEGORY_RULE = '/product/202309/categories/{category_id}/rules',
  BRANDS = '/product/202309/brands',
  ATTRIBUTES = '/product/202309/categories/{category_id}/attributes',
  PRODUCT_IMAGE = '/product/202309/images/upload',
  CREATE_PRODUCT = '/product/202309/products',
  PACKAGE_TIME_SLOT = '/fulfillment/202309/packages/{package_id}/handover_time_slots',
  SHIP_PACKAGE = '/fulfillment/202309/packages/{package_id}/ship',
  PACKAGE_DETAIL = '/fulfillment/202309/packages/{package_id}',
  ACTIVE_PRODUCT = '/product/202309/products/activate',
  DEACTIVE_PRODUCT = '/product/202309/products/deactivate',
  PACKAGE_SHIPPING_DOCUMENT = '/fulfillment/202309/packages/{package_id}/shipping_documents',
  SEARCH_RETURN = '/return_refund/202309/returns/search',
  SEARCH_RETURN_V2 = '/return_refund/202610/returns/search',
  RETURN_RECORDS = '/return_refund/202610/returns/{return_id}/records',
  RETURN_REJECT_REASONS = '/return_refund/202309/reject_reasons',
  RETURN_APPROVE = '/return_refund/202309/returns/{return_id}/approve',
  RETURN_REJECT = '/return_refund/202606/returns/{return_id}/reject',
  CANCELLATION_APPROVE = '/return_refund/202309/cancellations/{cancel_id}/approve',
  CANCELLATION_REJECT = '/return_refund/202309/cancellations/{cancel_id}/reject',
  CANCELLATIONS_SEARCH = '/return_refund/202602/cancellations/search',
  CANCELLATION_CREATE = '/return_refund/202602/cancellations',
  RETURN_CREATE = '/return_refund/202602/returns',
  REFUND_CALCULATE = '/return_refund/202602/refunds/calculate',
  DECISION_ELIGIBILITY = '/return_refund/202601/decision_eligibility',
  REVIEW_DECISIONS = '/return_refund/202606/review_decision',
  AFTERSALE_SEARCH = '/return_refund/202610/aftersales/search',
  AFTERSALE_REVIEW = '/return_refund/202609/aftersales/review',
  AFTERSALE_ELIGIBILITY = '/return_refund/202602/orders/{order_id}/aftersale_eligibility',
  RMA_SEARCH = '/return_refund/202610/rma/search',
  RETURN_SHIPPING_DOCUMENT = '/return_refund/202405/returns/shipping_documents',
  PACKAGE_SEARCH = '/fulfillment/202309/packages/search',
  PACKAGES_SHIP = '/fulfillment/202309/packages/ship',
  PACKAGES_COMBINE = '/fulfillment/202309/packages/combine',
  PACKAGES_UNCOMBINE = '/fulfillment/202309/packages/{package_id}/uncombine',
  PACKAGES_DELIVER = '/fulfillment/202309/packages/deliver',
  PACKAGES_CREATE = '/fulfillment/202512/packages',
  PACKAGES_COMBINABLE = '/fulfillment/202309/combinable_packages/search',
  ORDER_TRACKING = '/fulfillment/202309/orders/{order_id}/tracking',
  ORDER_SPLIT_ATTRIBUTES = '/fulfillment/202309/orders/split_attributes',
  ORDER_SPLIT = '/fulfillment/202309/orders/{order_id}/split',
  ORDER_SHIPPING_SERVICES = '/fulfillment/202309/orders/{order_id}/shipping_services/query',
  ORDER_SHIPPING_INFO = '/fulfillment/202309/orders/{order_id}/shipping_info/update',
  ORDER_MARK_SHIPPED = '/fulfillment/202610/orders/{order_id}/packages',
  ORDER_CUSTOMS_QUERY = '/fulfillment/202607/orders/customs_info/query',
  ORDER_CUSTOMS_SUBMIT = '/fulfillment/202607/orders/customs_info/submit',
  SHIPPING_EVIDENCE_SUBMIT = '/fulfillment/202612/shipping_evidence',
  SHIPPING_EVIDENCE_QUERY = '/fulfillment/202612/shipping_evidence/query',
  INVOICE_UPLOAD = '/fulfillment/202502/invoice/upload',
  WAREHOUSES = '/logistics/202309/warehouses',
  GLOBAL_WAREHOUSES = '/logistics/202309/global_warehouses',
  WAREHOUSE_DELIVERY_OPTIONS = '/logistics/202309/warehouses/{warehouse_id}/delivery_options',
  SHIPPING_PROVIDERS = '/logistics/202309/delivery_options/{delivery_option_id}/shipping_providers',
  SELLER_TEMPLATES = '/logistics/202510/seller_templates',
  SELLER_TEMPLATE_EXIST = '/logistics/202606/seller_template/template_exist',
  LOGISTICS_ORDER_TRACKING = '/logistics/202604/orders/{order_id}/tracking',
  EVENT_WEBHOOKS = '/event/202309/webhooks',
}

enum PATH_202502 {
  FETCH_TOKEN = '/v2/oauth/token',
}

enum PATH_FINANCE {
  STATEMENTS = '/finance/202309/statements',
  STATEMENT_TRANSACTIONS = '/finance/202501/statements/{statement_id}/statement_transactions',
  ORDER_STATEMENT_TRANSACTIONS = '/finance/202501/orders/{order_id}/statement_transactions',
  PAYMENTS = '/finance/202605/payments',
  WITHDRAWALS = '/finance/202309/withdrawals',
  UNSETTLED_TRANSACTIONS = '/finance/202507/orders/unsettled',
  ACCOUNT_BALANCES = '/finance/202609/account_balances',
  ACCOUNT_TRANSACTIONS = '/finance/202609/account_transactions',
}

enum DOCUMENT_TYPE {
  PACKING_SLIP = 'PACKING_SLIP', //PDF
  SHIPPING_LABEL = 'SHIPPING_LABEL', //PDF
  SHIPPING_LABEL_PICTURE = 'SHIPPING_LABEL_PICTURE', //PNG
  SHIPPING_LABEL_AND_PACKING_SLIP = 'SHIPPING_LABEL_AND_PACKING_SLIP',
}

enum PATH_PLACEHOLDER {
  CATEGORY = '{category_id}',
  PACKAGE = '{package_id}',
}

enum CODE {
  SUCCESS = 0,
}

export {
  WEBHOOK_TYPE as TIKTOK_WEBHOOK_TYPE,
  REVERSE_TYPE as TIKTOK_REVERSE_TYPE,
  ORDER_STATUS as TIKTOK_ORDER_STATUS,
  PRODUCT_STATUS as TIKTOK_PRODUCT_STATUS,
  REVERSE_ORDER_STATUS as TIKTOK_REVERSE_ORDER_STATUS,
  REVERSE_EVENT_TYPE as TIKTOK_REVERSE_EVENT_TYPE,
  REVERSE_USER as TIKTOK_REVERSE_USER,
  USER as TIKTOK_USER,
  PATH as TIKTOK_PATH,
  PATH_202309 as TIKTOK_PATH_202309,
  PATH_202502 as TIKTOK_PATH_202502,
  PATH_FINANCE as TIKTOK_PATH_FINANCE,
  PATH_PLACEHOLDER as TIKTOK_PATH_PLACEHOLDER,
  DOCUMENT_TYPE as TIKTOK_DOCUMENT_TYPE,
  CODE as TIKTOK_CODE,
  ALGORITHM as TIKTOK_ALGORITHM,
  DIGEST as TIKTOK_DIGEST,
  END_POINT as TIKTOK_END_POINT,
  END_POINT_UAT as TIKTOK_END_POINT_UAT,
  END_POINT_AUTH as TIKTOK_END_POINT_AUTH,
  END_POINT_AUTH_202502 as TIKTOK_END_POINT_AUTH_2502,
  END_POINT_AUTH_UAT as TIKTOK_END_POINT_AUTH_UAT,
  END_POINT_AUTH_2309 as TIKTOK_END_POINT_AUTH_2309,
};
