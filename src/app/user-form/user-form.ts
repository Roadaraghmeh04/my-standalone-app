import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // ✅ أضفنا هذا
import { UserService } from '../user.service';
import { User } from '../user.modules';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.scss']
})
export class UserFormComponent {
  user: User = { name: '', dob: '', email: '', phone: '' };
  isEditing = false;
  today: string = new Date().toISOString().split('T')[0];

  constructor(
    public userService: UserService,
    private router: Router // ✅ أضفنا هذا
  ) {
    this.userService.editingUser$.subscribe((data: { user: User; index: number } | null) => {
      if (data) {
        this.user = { ...data.user };
        this.isEditing = true;
        this.userService.setEditingIndex(data.index);
      }
    });
  }

  onSubmit() {
    const selectedDate = new Date(this.user.dob);
    const now = new Date();

    if (selectedDate > now) {
      alert('Date of birth cannot be in the future.');
      return;
    }

    if (!this.user.email.includes('@')) {
      alert('Email must contain "@" symbol.');
      return;
    }

    if (!/^\d+$/.test(this.user.phone)) {
      alert('Phone must contain digits only.');
      return;
    }

    const isDuplicate = this.userService.getUsers().some((u, index) => {
      if (this.isEditing) {
        return u.email === this.user.email && index !== this.userService.getEditingIndex();
      }
      return u.email === this.user.email;
    });

    if (isDuplicate) {
      alert('Email must be unique.');
      return;
    }

    if (this.isEditing) {
      this.userService.updateUser(this.user);
      this.isEditing = false;
    } else {
      this.userService.addUser({ ...this.user });
    }

    // Reset form
    this.user = { name: '', dob: '', email: '', phone: '' };
    this.router.navigate(['/']); // ✅ يرجع بعد الحفظ
  }

  // ✅ زر العودة
  goBack() {
    this.router.navigate(['/']);
  }
}
