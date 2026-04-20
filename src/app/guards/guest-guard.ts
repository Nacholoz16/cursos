import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { filter, map, switchMap, take } from 'rxjs';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.initialized$.pipe(
    filter(isInit => isInit === true),
    take(1),
    switchMap(() => authService.user$),
    take(1),
    map(user => {
      if (user) {
        router.navigate(['/home']);
        return false;
      }
      return true;
    })
  );
};