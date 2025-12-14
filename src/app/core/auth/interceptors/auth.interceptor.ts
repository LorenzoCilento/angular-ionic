import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap, catchError, throwError } from 'rxjs';
import { TokenManagerService } from '../services/token-manager.service';
import { Router } from '@angular/router';

const PUBLIC_ENDPOINTS = ['/auth/login', '/auth/register'];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isPublicEndpoint = PUBLIC_ENDPOINTS.some(endpoint => req.url.includes(endpoint));
  
  if (isPublicEndpoint) {
    return next(req);
  }

  const tokenManager = inject(TokenManagerService);
  const router = inject(Router);

  return from(tokenManager.getAccessToken()).pipe(
    switchMap(token => {
      const clonedReq = token 
        ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
        : req;
      
      return next(clonedReq).pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401) {
            tokenManager.clearTokens();
            router.navigate(['/auth/login']);
          }
          return throwError(() => error);
        })
      );
    })
  );
};
