import { Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Loan } from '../models/loan.model';

@Injectable()
export abstract class LoanRepository {
  abstract getByUser(userId: string): Observable<Loan[]>;
}

export const LOAN_REPOSITORY = new InjectionToken<LoanRepository>('LoanRepository');
