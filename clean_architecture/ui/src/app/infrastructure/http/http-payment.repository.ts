import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../../core/domain/models/payment.model';
import { PaymentRepository } from '../../core/domain/repositories/payment.repository';

@Injectable()
export class HttpPaymentRepository extends PaymentRepository {
  constructor(private http: HttpClient) { super(); }

  override getByLoan(loanId: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`/api/loans/${loanId}/payments`);
  }
}
