import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Loan } from '../../core/domain/models/loan.model';
import { LoanRepository } from '../../core/domain/repositories/loan.repository';

@Injectable()
export class HttpLoanRepository extends LoanRepository {
  constructor(private http: HttpClient) { super(); }

  override getByUser(userId: string): Observable<Loan[]> {
    return this.http.get<Loan[]>(`/api/users/${userId}/loans`);
  }
}
