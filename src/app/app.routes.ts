import { Routes } from '@angular/router';
import { Today } from './today/page/today';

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
];
