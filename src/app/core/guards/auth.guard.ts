import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(private authService: AuthService, private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        if (this.authService.isLoggedIn()) {
            const allowedRoles = route.data['roles'] as Array<string>;
            if (allowedRoles) {
                if (this.authService.hasRole(allowedRoles)) {
                    return true;
                } else {
                    // Role not authorized, redirect to dashboard or forbidden page
                    this.router.navigate(['/dashboard']);
                    return false;
                }
            }
            return true;
        }

        // Not logged in so redirect to login page with the return url
        this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
        return false;
    }
}
