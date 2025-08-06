import { Injectable } from '@angular/core';
import { User } from './user.modules';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private users: User[] = [
    { name: 'Ali', dob: '1990-06-15', email: 'ali@example.com', phone: '1234567890' },
  ];

  private editingUserSource = new BehaviorSubject<{ user: User; index: number } | null>(null);
  editingUser$ = this.editingUserSource.asObservable();

  private editingIndex: number | null = null;

  getUsers() {
    return this.users;
  }

  // ✅ عدّلنا هنا لتقبل null
  startEditUser(index: number | null) {
    this.editingIndex = index;

    if (index === null) {
      this.editingUserSource.next(null);
    } else {
      this.editingUserSource.next({ user: this.users[index], index });
    }
  }

  setEditingIndex(index: number | null) {
    this.editingIndex = index;
  }

  getEditingIndex() {
    return this.editingIndex;
  }

  updateUser(updatedUser: User) {
    if (this.editingIndex !== null && this.editingIndex >= 0) {
      this.users[this.editingIndex] = updatedUser;
      this.editingIndex = null;
    }
  }

  addUser(user: User) {
    this.users.push(user);
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
  }
}
