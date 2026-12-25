enum LOGISTICS_STATUS {
  LOGISTICS_NOT_STARTED = 'LOGISTICS_NOT_STARTED', //Initial status, order not ready for fulfillment
  LOGISTICS_REQUEST_CREATED = 'LOGISTICS_REQUEST_CREATED', //order arranged shipment
  LOGISTICS_PICKUP_DONE = 'LOGISTICS_PICKUP_DONE', //order handed over to 3PL
  LOGISTICS_PICKUP_RETRY = 'LOGISTICS_PICKUP_RETRY', //order pending 3PL retry pickup
  LOGISTICS_PICKUP_FAILED = 'LOGISTICS_PICKUP_FAILED', //order cancelled by 3PL due to failed pickup or picked up but not able to proceed with delivery
  LOGISTICS_DELIVERY_DONE = 'LOGISTICS_DELIVERY_DONE', //order successfully delivered
  LOGISTICS_DELIVERY_FAILED = 'LOGISTICS_DELIVERY_FAILED', //order cancelled due to 3PL delivery failed
  LOGISTICS_REQUEST_CANCELED = 'LOGISTICS_REQUEST_CANCELED', //order cancelled when order at LOGISTICS_REQUEST_CREATED
  LOGISTICS_COD_REJECTED = 'LOGISTICS_COD_REJECTED', //Integrated logistics COD: Order rejected for COD
  LOGISTICS_READY = 'LOGISTICS_READY', //order ready for fulfilment from payment perspective:non-COD: order paidCOD: order passed COD screening
  LOGISTICS_INVALID = 'LOGISTICS_INVALID', //order cancelled when order at LOGISTICS_READY
  LOGISTICS_LOST = 'LOGISTICS_LOST', //order cancelled due to 3PL lost the order
  LOGISTICS_PENDING_ARRANGE = 'LOGISTICS_PENDING_ARRANGE', //order logistics pending arrangement
}

enum ORDER_STATUS {
  UNPAID = 'UNPAID', //Order is created, buyer has not paid yet.
  PENDING = 'PENDING',
  READY_TO_SHIP = 'READY_TO_SHIP', //Seller can arrange shipment.
  PROCESSED = 'PROCESSED', //Seller has arranged shipment online and got tracking number from 3PL.
  SHIPPED = 'SHIPPED', //The parcel has been drop to 3PL or picked up by 3PL.
  TO_CONFIRM_RECEIVE = 'TO_CONFIRM_RECEIVE', //The order has been received by buyer.
  COMPLETED = 'COMPLETED', //The order has been completed.
  IN_CANCEL = 'IN_CANCEL', //The order's cancelation is under processing.
  CANCELLED = 'CANCELLED', //The order has been canceled.
  INVOICE_PENDING = 'INVOICE_PENDING',
  RETRY_SHIP = 'RETRY_SHIP', //3PL pickup parcel fail. Need to re arrange shipment.
}

enum RETURN_STATUS {
  REQUESTED = 'REQUESTED',
  ACCEPTED = 'ACCEPTED',
  CANCELLED = 'CANCELLED',
  JUDGING = 'JUDGING',
  REFUND_PAID = 'REFUND_PAID',
  CLOSED = 'CLOSED',
  PROCESSING = 'PROCESSING',
  SELLER_DISPUTE = 'SELLER_DISPUTE',
}

enum RETURN_SOLUTION {
  RETURN_REFUND = 'RETURN_REFUND',
  REFUND = 'REFUND',
}

enum SHIPPING_DOCUMENT_TYPE {
  THERMAL_AIR_WAYBILL = 'THERMAL_AIR_WAYBILL',
  NORMAL_AIR_WAYBILL = 'NORMAL_AIR_WAYBILL',
}

enum STATUS_SHIPPING_DOCUMENT {
  FAILED = 'FAILED',
  READY = 'READY',
  PROCESSING = 'PROCESSING',
}

const ALGORITHM = 'sha256';
const DIGEST = 'hex';

const MAX_PAGE_SIZE = 100;
const END_POINT = 'https://partner.shopeemobile.com';
const END_POINT_SANDBOX = 'https://partner.test-stable.shopeemobile.com';
// const END_POINT = 'https://openplatform.sandbox.test-stable.shopee.sg';

enum PATH {
  ADD_ITEM = '/api/v2/product/add_item',
  ORDER_LIST = '/api/v2/order/get_order_list',
  ORDER_DETAIL = '/api/v2/order/get_order_detail',
  SHIPPING_PARAMS = '/api/v2/logistics/get_shipping_parameter',
  SHIP_ORDER = '/api/v2/logistics/ship_order',
  ADDRESS_LIST = '/api/v2/logistics/get_address_list',
  AUTH_TOKEN = '/api/v2/auth/token/get',
  REFRESH_TOKEN = '/api/v2/auth/access_token/get',
  GET_SHIPPING_DOCUMENTS = '/api/v2/logistics/get_shipping_document_result',
  GET_SHIPPING_DOCUMENT_PARAMETER = '/api/v2/logistics/get_shipping_document_parameter',
  CREATE_SHIPPING_DOCUMENTS = '/api/v2/logistics/create_shipping_document',
  TRACKING_INFO = '/api/v2/logistics/get_tracking_info',
  DOWNLOAD_SHIPPING_DOCUMENT = '/api/v2/logistics/download_shipping_document',
  GET_SHIPPING_INFO = '/api/v2/logistics/get_shipping_document_data_info',
  GENERATE_AUTH_LINK = '/api/v2/shop/auth_partner',
  CHANNEL_LIST = '/api/v2/logistics/get_channel_list',
  GET_ITEM_LIST = '/api/v2/product/get_item_list',
  GET_ITEM_BASE = '/api/v2/product/get_item_base_info',
  GET_MODEL_LIST = '/api/v2/product/get_model_list',
  UPDATE_STOCK = '/api/v2/product/update_stock',
  UPDATE_PRICE = '/api/v2/product/update_price',
  GET_BUNDLE = '/api/v2/bundle_deal/get_bundle_deal',
  GET_ESCROW = '/api/v2/payment/get_escrow_detail',
  ESCROW_DETAIL = '/api/v2/payment/get_escrow_detail',
  ESCROW_DETAIL_BATCH = '/api/v2/payment/get_escrow_detail_batch',
  ESCROW_LIST = '/api/v2/payment/get_escrow_list',
  INCOME_OVERVIEW = '/api/v2/payment/get_income_overview',
  INCOME_DETAIL = '/api/v2/payment/get_income_detail',
  GENERATE_INCOME_REPORT = '/api/v2/payment/generate_income_report',
  GET_INCOME_REPORT = '/api/v2/payment/get_income_report',
  WALLET_TRANSACTION_LIST = '/api/v2/payment/get_wallet_transaction_list',
  PAYOUT_INFO = '/api/v2/payment/get_payout_info',
  UNLIST_ITEM = '/api/v2/product/unlist_item',
  SEARCH_ITEM = '/api/v2/product/search_item',
  RETURN_DETAIL = '/api/v2/returns/get_return_detail',
  RETURN_DISPUTE_REASON = '/api/v2/returns/get_return_dispute_reason',
  RETURN_QUERY_PROOF = '/api/v2/returns/query_proof',
  RETURN_LIST = '/api/v2/returns/get_return_list',
  RETURN_CONVERT_IMAGE = '/api/v2/returns/convert_image',
  RETURN_UPLOAD_PROOF = '/api/v2/returns/upload_proof',
  RETURN_DISPUTE = '/api/v2/returns/dispute',
  RETURN_SOLUTION = '/api/v2/returns/get_available_solutions',
  RETURN_CONFIRM = '/api/v2/returns/confirm',
  GET_COMMENTS = '/api/v2/product/get_comment',
  GET_CATEGORY = '/api/v2/product/get_category',
  GET_BRAND_LIST = '/api/v2/product/get_brand_list',
  GET_ATTRIBUTES = '/api/v2/product/get_attribute_tree',
  GET_PROFILE = '/api/v2/shop/get_profile',
  GET_SHOP_INFO = '/api/v2/shop/get_shop_info',
  GET_BOOKING_TRACKING_NUMBER = '/api/v2/logistics/get_booking_tracking_number',
  GET_TRACKING_NUMBER = '/api/v2/logistics/get_tracking_number',
  GET_MASS_TRACKING_NUMBER = '/api/v2/logistics/get_mass_tracking_number',
  PACKAGE_DETAIL = '/api/v2/order/get_package_detail',
  SEARCH_PACKAGE_LIST = '/api/v2/order/search_package_list',
  // Product
  GET_ITEM_EXTRA_INFO = '/api/v2/product/get_item_extra_info',
  GET_ITEM_LIMIT = '/api/v2/product/get_item_limit',
  UPDATE_ITEM = '/api/v2/product/update_item',
  UPDATE_TIER_VARIATION = '/api/v2/product/update_tier_variation',
  INIT_TIER_VARIATION = '/api/v2/product/init_tier_variation',
  ADD_MODEL = '/api/v2/product/add_model',
  UPDATE_MODEL = '/api/v2/product/update_model',
  GET_VARIATIONS = '/api/v2/product/get_variations',
  GET_SIZE_CHART_LIST = '/api/v2/product/get_size_chart_list',
  GET_SIZE_CHART_DETAIL = '/api/v2/product/get_size_chart_detail',
  GET_RECOMMEND_ATTRIBUTE = '/api/v2/product/get_recommend_attribute',
  GET_WEIGHT_RECOMMENDATION = '/api/v2/product/get_weight_recommendation',
  GET_ITEM_PROMOTION = '/api/v2/product/get_item_promotion',
  GET_BOOSTED_LIST = '/api/v2/product/get_boosted_list',
  BOOST_ITEM = '/api/v2/product/boost_item',
  REPLY_COMMENT = '/api/v2/product/reply_comment',
  SEARCH_ATTRIBUTE_VALUE_LIST = '/api/v2/product/search_attribute_value_list',
  GET_ITEM_VIOLATION_INFO = '/api/v2/product/get_item_violation_info',
  CATEGORY_RECOMMEND = '/api/v2/product/category_recommend',
  REGISTER_BRAND = '/api/v2/product/register_brand',
  GET_KIT_ITEM_INFO = '/api/v2/product/get_kit_item_info',
  GET_KIT_ITEM_LIMIT = '/api/v2/product/get_kit_item_limit',
  ADD_KIT_ITEM = '/api/v2/product/add_kit_item',
  // Order
  GET_SHIPMENT_LIST = '/api/v2/order/get_shipment_list',
  SPLIT_ORDER = '/api/v2/order/split_order',
  UNSPLIT_ORDER = '/api/v2/order/unsplit_order',
  CANCEL_ORDER = '/api/v2/order/cancel_order',
  SET_NOTE = '/api/v2/order/set_note',
  HANDLE_BUYER_CANCELLATION = '/api/v2/order/handle_buyer_cancellation',
  GET_ESTIMATE_CANCEL_VALUE = '/api/v2/order/get_estimate_cancel_value',
  GET_BOOKING_LIST = '/api/v2/order/get_booking_list',
  GET_BOOKING_DETAIL = '/api/v2/order/get_booking_detail',
  GET_PENDING_BUYER_INVOICE_ORDER_LIST = '/api/v2/order/get_pending_buyer_invoice_order_list',
  GET_BUYER_INVOICE_INFO = '/api/v2/order/get_buyer_invoice_info',
  UPLOAD_INVOICE_DOC = '/api/v2/order/upload_invoice_doc',
  DOWNLOAD_INVOICE_DOC = '/api/v2/order/download_invoice_doc',
  GENERATE_FBS_INVOICES = '/api/v2/order/generate_fbs_invoices',
  GET_FBS_INVOICES_RESULT = '/api/v2/order/get_fbs_invoices_result',
  DOWNLOAD_FBS_INVOICES = '/api/v2/order/download_fbs_invoices',
  HANDLE_PRESCRIPTION_CHECK = '/api/v2/order/handle_prescription_check',
  // Logistics
  SET_ADDRESS_CONFIG = '/api/v2/logistics/set_address_config',
  UPDATE_ADDRESS = '/api/v2/logistics/update_address',
  GET_MASS_SHIPPING_PARAMETER = '/api/v2/logistics/get_mass_shipping_parameter',
  MASS_SHIP_ORDER = '/api/v2/logistics/mass_ship_order',
  BATCH_SHIP_ORDER = '/api/v2/logistics/batch_ship_order',
  UPDATE_SHIPPING_ORDER = '/api/v2/logistics/update_shipping_order',
  UPDATE_TRACKING_STATUS = '/api/v2/logistics/update_tracking_status',
  GET_OPERATING_HOURS = '/api/v2/logistics/get_operating_hours',
  GET_OPERATING_HOUR_RESTRICTIONS = '/api/v2/logistics/get_operating_hour_restrictions',
  UPDATE_OPERATING_HOURS = '/api/v2/logistics/update_operating_hours',
  CREATE_SHIPPING_DOCUMENT_JOB = '/api/v2/logistics/create_shipping_document_job',
  GET_SHIPPING_DOCUMENT_JOB_STATUS = '/api/v2/logistics/get_shipping_document_job_status',
  DOWNLOAD_SHIPPING_DOCUMENT_JOB = '/api/v2/logistics/download_shipping_document_job',
  GET_BOOKING_SHIPPING_PARAMETER = '/api/v2/logistics/get_booking_shipping_parameter',
  SHIP_BOOKING = '/api/v2/logistics/ship_booking',
  GET_BOOKING_SHIPPING_DOCUMENT_PARAMETER = '/api/v2/logistics/get_booking_shipping_document_parameter',
  CREATE_BOOKING_SHIPPING_DOCUMENT = '/api/v2/logistics/create_booking_shipping_document',
  GET_BOOKING_SHIPPING_DOCUMENT_RESULT = '/api/v2/logistics/get_booking_shipping_document_result',
  GET_BOOKING_SHIPPING_DOCUMENT_DATA_INFO = '/api/v2/logistics/get_booking_shipping_document_data_info',
  GET_BOOKING_TRACKING_INFO = '/api/v2/logistics/get_booking_tracking_info',
  DOWNLOAD_BOOKING_SHIPPING_DOCUMENT = '/api/v2/logistics/download_booking_shipping_document',
  UPDATE_SELF_COLLECTION_ORDER_LOGISTICS = '/api/v2/logistics/update_self_collection_order_logistics',
  BATCH_UPDATE_TPF_WAREHOUSE_TRACKING_STATUS = '/api/v2/logistics/batch_update_tpf_warehouse_tracking_status',
  // Returns
  RETURN_OFFER = '/api/v2/returns/offer',
  RETURN_ACCEPT_OFFER = '/api/v2/returns/accept_offer',
  RETURN_CANCEL_DISPUTE = '/api/v2/returns/cancel_dispute',
  RETURN_UPLOAD_SHIPPING_PROOF = '/api/v2/returns/upload_shipping_proof',
  RETURN_SHIPPING_CARRIER = '/api/v2/returns/get_shipping_carrier',
  RETURN_REVERSE_TRACKING_INFO = '/api/v2/returns/get_reverse_tracking_info',
  // Payment
  GET_INCOME_STATEMENT = '/api/v2/payment/get_income_statement',
  GENERATE_INCOME_STATEMENT = '/api/v2/payment/generate_income_statement',
  GET_PAYOUT_DETAIL = '/api/v2/payment/get_payout_detail',
  GET_BILLING_TRANSACTION_INFO = '/api/v2/payment/get_billing_transaction_info',
  GET_PAYMENT_METHOD_LIST = '/api/v2/payment/get_payment_method_list',
  GET_SHOP_INSTALLMENT_STATUS = '/api/v2/payment/get_shop_installment_status',
  SET_SHOP_INSTALLMENT_STATUS = '/api/v2/payment/set_shop_installment_status',
  GET_ITEM_INSTALLMENT_STATUS = '/api/v2/payment/get_item_installment_status',
  SET_ITEM_INSTALLMENT_STATUS = '/api/v2/payment/set_item_installment_status',
  // Shop
  UPDATE_PROFILE = '/api/v2/shop/update_profile',
  GET_WAREHOUSE_DETAIL = '/api/v2/shop/get_warehouse_detail',
  GET_SHOP_HOLIDAY_MODE = '/api/v2/shop/get_shop_holiday_mode',
  SET_SHOP_HOLIDAY_MODE = '/api/v2/shop/set_shop_holiday_mode',
  GET_SHOP_NOTIFICATION = '/api/v2/shop/get_shop_notification',
  GET_AUTHORISED_RESELLER_BRAND = '/api/v2/shop/get_authorised_reseller_brand',
  GET_BR_ONSBOARDING_INFO = '/api/v2/shop/get_br_shop_onboarding_info',
}

export {
  LOGISTICS_STATUS as SHOPEE_LOGISTICS_STATUS,
  ORDER_STATUS as SHOPEE_ORDER_STATUS,
  RETURN_STATUS as SHOPEE_RETURN_STATUS,
  RETURN_SOLUTION as SHOPEE_RETURN_SOLUTION,
  SHIPPING_DOCUMENT_TYPE as SHOPEE_SHIPPING_DOCUMENT_TYPE,
  STATUS_SHIPPING_DOCUMENT as SHOPEE_STATUS_SHIPPING_DOCUMENT,
  PATH as SHOPEE_PATH,
  ALGORITHM as SHOPEE_ALGORITHM,
  DIGEST as SHOPEE_DIGEST,
  MAX_PAGE_SIZE as SHOPEE_MAX_PAGE_SIZE,
  END_POINT as SHOPEE_END_POINT,
  END_POINT_SANDBOX as SHOPEE_END_POINT_SANDBOX,
};

