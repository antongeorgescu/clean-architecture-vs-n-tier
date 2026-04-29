import { Component, Input, OnChanges, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetLoansByUserUseCase } from '../../../../core/application/get-loans-by-user.use-case';
import { Loan } from '../../../../core/domain/models/loan.model';
import { User } from '../../../../core/domain/models/user.model';

@Component({
  selector: 'app-loans-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loans-panel.component.html',
  styleUrls: ['./loans-panel.component.css']
})
export class LoansPanelComponent implements OnChanges {
  @Input() selectedUser: User | null = null;
  @Output() loanSelected = new EventEmitter<Loan | null>();

  loans: Loan[] = [];
  selectedLoanId: string | null = null;
  loading = false;
  error: string | null = null;

  constructor(private getLoans: GetLoansByUserUseCase) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedUser']) {
      this.loans = [];
      this.selectedLoanId = null;
      this.loanSelected.emit(null);
      if (this.selectedUser) {
        this.loading = true;
        this.getLoans.execute(this.selectedUser.userId).subscribe({
          next: (data: Loan[]) => { this.loans = data; this.loading = false; },
          error: ()   => { this.error = 'Failed to load loans.'; this.loading = false; }
        });
      }
    }
  }

  selectLoan(loan: Loan): void {
    this.selectedLoanId = loan.loanId;
    this.loanSelected.emit(loan);
  }

  fmt(v: number | undefined): string {
    return v == null ? '—' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
  }
}
