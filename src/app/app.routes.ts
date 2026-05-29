import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { EmployeesComponent } from './employees/employees';
import { LoginComponent } from './login/login';

import { authGuard } from './auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },

  {
    path: 'employees',
    component: EmployeesComponent,
    canActivate: [authGuard],
  },

  {
    path: 'login',
    component: LoginComponent,
  },
];
