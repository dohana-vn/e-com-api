interface PackageDetail {
  package_detail_info_list: [
    {
      ofc_package_id: string;
      tracking_number: string;
      logistic_detail_info_list: [
        {
          status_code: string;
          proof_images: [];
          detail_type: string;
          receive_time: number;
          description: string;
          title: string;
          event_time: number;
          package_location_name: string;
        },
      ];
    },
  ];
}

interface ResponseTraceOrder {
  result: {
    not_success: boolean;
    success: boolean;
    module: Array<PackageDetail>;
    error_code: any;
    repeated: boolean;
    retry: boolean;
  };
  code: string;
  request_id: string;
}

interface ItemList {
  order_item_id: number;
  msg: string;
  item_err_code: string;
  tracking_number: string;
  shipment_provider: string;
  package_id: string;
  retry: boolean;
}
interface PackOrder {
  order_item_list: Array<ItemList>;
  order_id: number;
}

interface ResponsePackOrder {
  result: {
    data: {
      pack_order_list: Array<PackOrder>;
    };
    success: boolean;
  };
  code: string;
  request_id: string;
}

interface PackageRTS {
  msg: string;
  item_err_code: string;
  package_id: string;
  retry: boolean;
}

interface ResponseRTSOrder {
  result: {
    data: {
      packages: Array<PackageRTS>;
    };
    success: boolean;
  };
  code: string;
  request_id: string;
}

interface LazadaOrderItem {
  order_item_id: string | number;
  order_id: string | number;
  package_id?: string | null;
  tracking_code?: string | null;
  status?: string;
  name?: string;
  product_id?: string | number;
  sku_id?: string | number;
  sku?: string;
  shop_sku?: string;
  variation?: string;
  item_price?: string;
  paid_price?: string;
  quantity?: number | string;
  product_main_image?: string;
  shipment_provider?: string;
  shipping_type?: string;
  shipping_service_cost?: string | number;
  return_status?: string;
  reason?: string;
  reason_detail?: string;
  cancel_return_initiator?: string;
  created_at?: string;
  updated_at?: string;
  promised_shipping_time?: string;
  currency?: string;
  is_digital?: string | number;
  [key: string]: any;
}

interface LazadaOrder {
  order_id: string | number;
  order_number?: string;
  statuses?: string[];
  items_count?: number;
  price?: string;
  shipping_fee?: string;
  voucher?: string;
  voucher_platform?: string;
  voucher_seller?: string;
  payment_method?: string;
  created_at?: string;
  updated_at?: string;
  customer_first_name?: string;
  customer_last_name?: string;
  buyer_note?: string;
  remarks?: string;
  address_shipping?: Record<string, any>;
  address_billing?: Record<string, any>;
  recipient_info?: Record<string, any>;
  promised_shipping_times?: string;
  warehouse_code?: string;
  need_cancel_confirm?: boolean | string;
  is_cancel_pending?: boolean | string;
  [key: string]: any;
}

interface LazadaGetOrdersResponse {
  code: string;
  request_id?: string;
  data?: {
    countTotal?: number;
    count?: number;
    orders?: LazadaOrder[];
  };
  message?: string;
}

interface LazadaOrderItemsGroup {
  order_id?: string | number;
  order_number?: string;
  order_items?: LazadaOrderItem[];
}

interface LazadaGetMultipleOrderItemsResponse {
  code: string;
  request_id?: string;
  data?: LazadaOrderItemsGroup[];
  message?: string;
}

export type {
  ResponseTraceOrder as LazadaResponseTraceOrder,
  ResponsePackOrder as LazadaResponsePackOrder,
  ResponseRTSOrder as LazadaResponseRTSOrder,
  LazadaOrder,
  LazadaOrderItem,
  LazadaOrderItemsGroup,
  LazadaGetOrdersResponse,
  LazadaGetMultipleOrderItemsResponse,
};
