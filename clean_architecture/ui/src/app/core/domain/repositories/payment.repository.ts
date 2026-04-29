import { Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment.model';

@Injectable()
export abstract class PaymentRepository {
  abstract getByLoan(loanId: string): Observable<Payment[]>;
}

export const PAYMENT_REPOSITORY = new InjectionToken<PaymentRepository>('PaymentRepository');
