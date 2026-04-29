import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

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

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (data) => { this.users = data; this.loading = false; },
      error: () => { this.error = 'Failed to load users.'; this.loading = false; }
    });
  }

  selectUser(user: User): void {
    this.selectedUserId = user.userId;
    this.userSelected.emit(user);
  }

  fullName(user: User): string {
    return [user.firstName, user.middleName, user.lastName, user.suffix]
      .filter(Boolean).join(' ');
  }
}
