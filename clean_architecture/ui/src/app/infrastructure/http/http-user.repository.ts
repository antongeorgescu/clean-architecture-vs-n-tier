import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../core/domain/models/user.model';
import { UserRepository } from '../../core/domain/repositories/user.repository';

/** Concrete HTTP implementation — lives in Infrastructure, implements Domain contract. */
@Injectable()
export class HttpUserRepository extends UserRepository {
  constructor(private http: HttpClient) { super(); }

  override getAll(): Observable<User[]> {
    return this.http.get<User[]>('/api/users');
  }
}
