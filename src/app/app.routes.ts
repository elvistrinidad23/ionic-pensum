import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pensum',
    pathMatch: 'full',
  },
  {
    path: 'pensum',
    loadComponent: () =>
      import('./pensum/pensum.page').then(m => m.PensumPage),
  },
];
