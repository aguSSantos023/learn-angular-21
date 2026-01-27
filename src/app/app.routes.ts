import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'forms',
    loadComponent: () => import('../app/pages/forms-page/forms-page').then((m) => m.FormsPage),
  },
  {
    path: 'animations',
    loadComponent: () =>
      import('../app/pages/animations-page/animations-page').then((m) => m.AnimationsPage),
  },
];
