import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersGridComponent } from './presentation/features/loan-dashboard/users-grid/users-grid.component';
import { LoansPanelComponent } from './presentation/features/loan-dashboard/loans-panel/loans-panel.component';
import { PaymentsPanelComponent } from './presentation/features/loan-dashboard/payments-panel/payments-panel.component';
import { User } from './core/domain/models/user.model';
import { Loan } from './core/domain/models/loan.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UsersGridComponent, LoansPanelComponent, PaymentsPanelComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  selectedUser: User | null = null;
  selectedLoan: Loan | null = null;

  onUserSelected(user: User): void {
    this.selectedUser = user;
    this.selectedLoan = null;
  }

  onLoanSelected(loan: Loan | null): void {
    this.selectedLoan = loan;
  }
}
