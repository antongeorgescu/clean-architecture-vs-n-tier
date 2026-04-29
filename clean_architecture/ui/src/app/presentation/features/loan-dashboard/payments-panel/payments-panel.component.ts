import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetPaymentsByLoanUseCase } from '../../../../core/application/get-payments-by-loan.use-case';
import { Payment } from '../../../../core/domain/models/payment.model';
import { Loan } from '../../../../core/domain/models/loan.model';

@Component({
  selector: 'app-payments-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payments-panel.component.html',
  styleUrls: ['./payments-panel.component.css']
})
export class PaymentsPanelComponent implements OnChanges {
  @Input() selectedLoan: Loan | null = null;

  payments: Payment[] = [];
  loading = false;
  error: string | null = null;

  constructor(private getPayments: GetPaymentsByLoanUseCase) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedLoan']) {
      this.payments = [];
      if (this.selectedLoan) {
        this.loading = true;
        this.getPayments.execute(this.selectedLoan.loanId).subscribe({
          next: (data: Payment[]) => { this.payments = data; this.loading = false; },
          error: ()   => { this.error = 'Failed to load payments.'; this.loading = false; }
        });
      }
    }
  }

  fmt(v: number | undefined): string {
    return v == null ? '—' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
  }

  totalPaid(): number {
    return this.payments
      .filter(p => p.paymentStatus === 'COMPLETED' || p.paymentStatus === 'PAID')
      .reduce((s, p) => s + p.paymentAmount, 0);
  }
}
