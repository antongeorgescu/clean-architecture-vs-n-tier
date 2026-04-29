import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetUsersUseCase } from '../../../../core/application/get-users.use-case';
import { User } from '../../../../core/domain/models/user.model';

@Component({
  selector: 'app-users-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-grid.component.html',
  styleUrls: ['./users-grid.component.css']
})
export class UsersGridComponent implements OnInit {
  @Output() userSelected = new EventEmitter<User>();

  users: User[] = [];
  selectedUserId: string | null = null;
  loading = false;
  error: string | null = null;

  // Depends on use case, not on repository — presentation layer boundary respected
  constructor(private getUsers: GetUsersUseCase) {}

  ngOnInit(): void {
    this.loading = true;
    this.getUsers.execute().subscribe({
      next: (data: User[]) => { this.users = data; this.loading = false; },
      error: ()   => { this.error = 'Failed to load users.'; this.loading = false; }
    });
  }

  selectUser(user: User): void {
    this.selectedUserId = user.userId;
    this.userSelected.emit(user);
  }

  fullName(u: User): string {
    return [u.firstName, u.middleName, u.lastName, u.suffix].filter(Boolean).join(' ');
  }
}
