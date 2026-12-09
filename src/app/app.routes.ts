import { Routes } from '@angular/router';
import { Today } from './today/page/today';
import { Login } from './login/page/login';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/today',
    pathMatch: 'full',
  },
  {
    path: 'today',
    component: Today,
  },
  {
    path: 'login',
    component: Login,
  },
];
