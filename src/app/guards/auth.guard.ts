import { inject, PLATFORM_ID } from '@angular/core'; // Añadir PLATFORM_ID
import { isPlatformServer } from '@angular/common'; // Añadir isPlatformServer
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { filter, map, switchMap, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.initialized$.pipe(
    filter(isInit => isInit === true),
    take(1),
    switchMap(() => authService.user$),
    take(1),
    map(user => {
      if (user) return true;
      router.navigate(['/login']);
      return false;
    })
  );
}