import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const isLoggedIn = false;

  if (isLoggedIn) {
    return true;
  }

  router.navigate(['/login']);

  return false;
};
