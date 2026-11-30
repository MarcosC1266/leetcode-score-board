import { Routes } from '@angular/router';
import { NotFoundPage } from './not-found/not-found-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'leadboard',
    pathMatch: 'full',
  },
  {
    path: 'leadboard',
    loadComponent: () => import('./leadboard/leadboard-page').then(c => c.LeadboardPage),
    title: 'Leetcode Leadboard'
  },
  {
    path: '**',
    component: NotFoundPage,
    title: 'Leetcode Leadborad | Pagina no encontrada'
  }
];
