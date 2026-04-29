import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../services/payment.service';
import { Payment } from '../../models/payment.model';
import { Loan } from '../../models/loan.model';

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

  constructor(private paymentService: PaymentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedLoan']) {
      this.payments = [];
      if (this.selectedLoan) {
        this.loading = true;
        this.paymentService.getPaymentsByLoan(this.selectedLoan.loanId).subscribe({
          next: (data) => { this.payments = data; this.loading = false; },
          error: () => { this.error = 'Failed to load payments.'; this.loading = false; }
        });
      }
    }
  }

  formatCurrency(value: number | undefined): string {
    if (value == null) return '—';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  totalPaid(): number {
    return this.payments
      .filter(p => p.paymentStatus === 'PAID')
      .reduce((sum, p) => sum + p.paymentAmount, 0);
  }
}
