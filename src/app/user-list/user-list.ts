import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { AgePipe } from '../shared/pipes/age.pipe';
import { UserService } from '../user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, AgePipe, DatePipe],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss']
})
export class UserListComponent {

  constructor(public userService: UserService, private router: Router) {}

  editUser(index: number) {
    this.userService.startEditUser(index);
    this.router.navigate(['/add']);
  }

  goToAddForm() {
    this.userService.startEditUser(null); // نمنع تعبئة البيانات القديمة
    this.router.navigate(['/add']);
  }

  removeUser(index: number) {
    this.userService.deleteUser(index);
  }
}

