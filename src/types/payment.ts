export interface MpesaPaymentData {
  phoneNumber: string;
  amount: number;
  orderId: string;
  description: string;
}

export interface MpesaPaymentResponse {
  success: boolean;
  transactionId?: string;
  message: string;
  checkoutRequestId?: string;
}

export interface OrderDetails {
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  deliveryAddress: string;
  phoneNumber: string;
}