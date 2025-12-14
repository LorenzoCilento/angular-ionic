import { Routes } from '@angular/router';

export const tabsRoutes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('../../features/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'profile',
    loadComponent: () => import('../../features/profile/profile.page').then(m => m.ProfilePage)
  },
  {
    path: 'settings',
    loadComponent: () => import('../../features/settings/settings.page').then(m => m.SettingsPage)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];
