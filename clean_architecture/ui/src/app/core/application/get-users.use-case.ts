import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../domain/models/user.model';
import { UserRepository } from '../domain/repositories/user.repository';

/** Use case: fetches all users via the abstract domain repository. */
@Injectable({ providedIn: 'root' })
export class GetUsersUseCase {
  private readonly repo = inject(UserRepository);

  execute(): Observable<User[]> {
    return this.repo.getAll();
  }
}
