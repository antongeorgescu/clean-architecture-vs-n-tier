export interface Loan {
  loanId: string;
  userId: string;
  externalLoanId?: string;
  loanType: string;
  loanStatus: string;
  loanPurpose?: string;
  principalAmount: number;
  currentBalance?: number;
  interestRate: number;
  interestRateType?: string;
  loanTermMonths: number;
  monthlyPaymentAmount?: number;
  disbursementDate: string;
  firstPaymentDueDate?: string;
  maturityDate: string;
  repaymentPlan?: string;
  servicerName?: string;
  daysDelinquent?: number;
}
