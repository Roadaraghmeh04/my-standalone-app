import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // ⬅️ أضف هذا
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class AppComponent {}
