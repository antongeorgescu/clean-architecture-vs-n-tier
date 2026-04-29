import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersGridComponent } from './components/users-grid/users-grid.component';
import { LoansPanelComponent } from './components/loans-panel/loans-panel.component';
import { PaymentsPanelComponent } from './components/payments-panel/payments-panel.component';
import { User } from './models/user.model';
import { Loan } from './models/loan.model';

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

  onLoanSelected(loan: Loan): void {
    this.selectedLoan = loan ?? null;
  }
}
