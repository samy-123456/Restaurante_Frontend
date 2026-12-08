import { inject, Inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Auth } from "./services/auth";

export const rolGuard: CanActivateFn = (route) =>{
    const auth =inject(Auth);
    const router =inject(Router);
    // 
    const role = route.data['roles'] as string [];

    if(auth.tieneRol(...role)){
        return true;
    }
    return router.createUrlTree(['/sin-permiso']);
}
