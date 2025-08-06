import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./user-list/user-list').then(m => m.UserListComponent)
  },
  {
    path: 'add',
    loadComponent: () => import('./user-form/user-form').then(m => m.UserFormComponent)
  }
];
