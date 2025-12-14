import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

export const guestGuard: CanActivateFn = async () => {
  const authService = inject(AuthenticationService);
  const router = inject(Router);

  if (!authService.isInitialized()) {
    await authService.initializeAuth();
  }

  if (!authService.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/tabs/home']);
};
