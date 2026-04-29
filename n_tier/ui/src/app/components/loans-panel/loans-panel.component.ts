import { Component, Input, OnChanges, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoanService } from '../../services/loan.service';
import { Loan } from '../../models/loan.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-loans-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loans-panel.component.html',
  styleUrls: ['./loans-panel.component.css']
})
export class LoansPanelComponent implements OnChanges {
  @Input() selectedUser: User | null = null;
  @Output() loanSelected = new EventEmitter<Loan>();

  loans: Loan[] = [];
  selectedLoanId: string | null = null;
  loading = false;
  error: string | null = null;

  constructor(private loanService: LoanService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedUser']) {
      this.loans = [];
      this.selectedLoanId = null;
      this.loanSelected.emit(undefined as unknown as Loan);
      if (this.selectedUser) {
        this.loading = true;
        this.loanService.getLoansByUser(this.selectedUser.userId).subscribe({
          next: (data) => { this.loans = data; this.loading = false; },
          error: () => { this.error = 'Failed to load loans.'; this.loading = false; }
        });
      }
    }
  }

  selectLoan(loan: Loan): void {
    this.selectedLoanId = loan.loanId;
    this.loanSelected.emit(loan);
  }

  formatCurrency(value: number | undefined): string {
    if (value == null) return '—';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }
}
