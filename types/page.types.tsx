//Props related to Transactions
export interface StatCardProps {
  title: string;
  subtitle: string;
  className?: string;
}

export interface TransactionData {
    id: string;
    request_datetime: string;
    request_amount: number | string;
    currency?: string;
    status?: string;
  }

export type TransactionHeaderProps = {
  transactionId: string;
  transactionData: any;
};

export type PaymentBreakdownProps ={
  transactionData: any;
}

export type TransactionDetailsProps ={
  transactionData: any;
  transactionId: string;
}

export type AppDetailsProps ={
  transactionData: any;
}

export type SettlementStatusProps ={
  transactionData: any;
}

export type TransactionAttempt = {
  status: boolean;
  message: string;
  card_number_last_4_digit: string;
  card_type: string;
  paid_on: string;
};

export type RefundRequest = {
  crate_on: string;
  update_on: string | null;
  reject_reason: string | null;
  status: string;
  is_refund: boolean;
  is_partially: boolean;
  refund_reason: string | null;
  refund_note: string | null;
  refund_amount: string;
};

export type ApiResponse = {
  data: {
    transaction_attempts: TransactionAttempt[];
    is_gateway_page_loaded: boolean;
    is_payment_started: boolean;
    refund_requests: RefundRequest[];
  };
};

export type TimelineEvent = {
  type: string;
  text: string;
  timestamp: string;
  subdescription?: string;
};

export type TimelineProps = {
  transactionId: string;
};

//Props related to Customers
export type CustomerHeaderProps = {
  customerId: string;
  customerData: any;
};

export interface CustomerItem {
  customer_id: string;
  customer_name: string;
  email: string;
  phone: string;
  payment_type: string;
  created_at: string | null;
  total_request_amount: number;
  last_payment_date: string | null;
  first_payment_date: string | null;
  description: string;
  transaction_count: number;
}

export interface CustomerData {
  customer_id: string;
  customer_name: string;
  email: string;
  phone: string;
  address: string | null;
  first_payment_date: string;
  last_payment_date: string;
  created_at: string;
  updated_at: string;
  usage: Record<string, number>;
  transactions: CustomerTransaction[];
  cards: CustomerCard[];
  subscriptions: CustomerSubscription[];
}

export interface CustomerTransaction {
  type: string;
  currency: string;
  request_amount: string;
  created_at: string;
  transaction_id: string;
  card_type: string;
}

export interface CustomerCard {
  card_mask: string;
  card_type: string;
  card_expire: string;
  card_name: string;
  card_nickname: string;
  is_default: boolean;
}

export interface CustomerSubscription {
  name: string;
  interval: string;
  interval_count: number;
  status_description: string;
  next_action_at: string | null;
}

export interface SubscriptionPaymentProps {
  customerData: any;
}

export interface TokenizationCardProps {
  customerData: any;
}

export interface PaymentDetailsProps {
  customerData: any;
}

export interface InsightsProps {
  customerData: any;
}

export interface DetailsProps {
  customerData: any;
}


//Props related to Discounts
export type DiscountItem = {
  id?: number;
  discount_id: string;
  discount_name: string;
  bank_db_id?: number;
  bank_id?: string;
  bank_name: string;
  payment_method: string;
  card_type: string;
  app_id?: number;
  app_name: string;
  discount_percentage: string;
  start_date: string;
  end_date: string;
  min_bill_value: string;
  max_bill_value: string;
  max_discount_applicable: string;
  bins: string[];
  status: string;
  is_live?: boolean;
  is_expired?: boolean;
  is_upcoming?: boolean;
  is_active?: boolean;
  is_deleted?: boolean;
  created_at: string;
  updated_at?: string;
  deleted_at?: string | null;
  created_by?: {
    id: number;
    email: string;
    phone_no: string;
  };
  updated_by?: unknown | null;
  deleted_by?: unknown | null;
};

export interface Bank {
  id: number;
  bank_id: string;
  name: string;
  display_name: string;
  code: string;
  logo: string;
  is_active: boolean;
}

export interface App {
  id: number;
  app_id: string;
  app_name: string;
  is_approved: boolean;
  is_active: boolean;
  brand_logo: string | null;
  redirection_url: string;
}

export type DiscountHeaderProps = {
  discountId: string;
  discountData: any;
};

export type DiscountDetailsProps = {
  discountData: any;
};

export type BinNumbers = {
  discountData: any;
};

export interface Option {
  label: string;
  value: string | number;
  disabled?: boolean;
}


//Props related to Logs
export interface LogRowProps {
  status: number | string;
  method: string;
  endpoint: string;
  timestamp: string;
  onClick?: () => void;
}

export interface ResponseBody {
  id: string;
  status: string;
  amount: number;
  currency: string;
  receipt_url: string;
  [key: string]: any;
}

export interface LogDetailProps {
  log: {
    method: string;
    endpoint: string;
    status: number | string;
    timestamp: string;
    transactionId?: string;
    ipAddress?: string;
    source?: string;
    origin?: string;
    responseBody?: ResponseBody;
  };
}