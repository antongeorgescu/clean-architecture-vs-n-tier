import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Loan } from '../domain/models/loan.model';
import { LoanRepository } from '../domain/repositories/loan.repository';

@Injectable({ providedIn: 'root' })
export class GetLoansByUserUseCase {
  private readonly repo = inject(LoanRepository);

  execute(userId: string): Observable<Loan[]> {
    return this.repo.getByUser(userId);
  }
}
