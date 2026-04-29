export interface Payment {
  paymentId: string;
  loanId: string;
  transactionId?: string;
  dueDate: string;
  paymentDate?: string;
  paymentStatus: string;
  paymentAmount: number;
  scheduledPaymentAmount?: number;
  principalPaid?: number;
  interestPaid?: number;
  feesPaid?: number;
  paymentMethod?: string;
  isAutoPayment?: boolean;
}
