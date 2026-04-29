import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment } from '../domain/models/payment.model';
import { PaymentRepository } from '../domain/repositories/payment.repository';

@Injectable({ providedIn: 'root' })
export class GetPaymentsByLoanUseCase {
  private readonly repo = inject(PaymentRepository);

  execute(loanId: string): Observable<Payment[]> {
    return this.repo.getByLoan(loanId);
  }
}
