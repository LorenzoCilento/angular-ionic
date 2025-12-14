import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';
import { guestGuard } from './core/auth/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadComponent: () => import('./layouts/public-layout/public-layout.component')
      .then(m => m.PublicLayoutComponent),
    loadChildren: () => import('./layouts/public-layout/public-layout.routes')
      .then(m => m.publicRoutes)
  },
  {
    path: 'tabs',
    canActivate: [authGuard],
    loadComponent: () => import('./layouts/tabs-layout/tabs-layout.component')
      .then(m => m.TabsLayoutComponent),
    loadChildren: () => import('./layouts/tabs-layout/tabs-layout.routes')
      .then(m => m.tabsRoutes)
  },
  {
    path: '**',
    redirectTo: '/tabs/home'
  }
];
