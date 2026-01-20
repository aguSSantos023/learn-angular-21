import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'forms',
    loadComponent: () => import('../app/pages/forms-page/forms-page').then( m => m.FormsPage)
  }
];
