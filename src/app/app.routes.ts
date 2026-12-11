import { Routes } from '@angular/router';
import { Journal } from './journal/page/journal';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'journal',
    pathMatch: 'full',
  },
  {
    path: 'journal',
    component: Journal,
  },
];
