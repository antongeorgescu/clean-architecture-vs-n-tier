import { Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

/** Abstract repository contract defined in the domain layer. */
@Injectable()
export abstract class UserRepository {
  abstract getAll(): Observable<User[]>;
}

export const USER_REPOSITORY = new InjectionToken<UserRepository>('UserRepository');
