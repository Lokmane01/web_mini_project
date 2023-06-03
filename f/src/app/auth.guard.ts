import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private auth:AuthService,private router:Router){}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      let b:boolean = true;
      if(this.auth.isLoggedIn()!=route.data['login']){
        if(this.auth.isLoggedIn())
          this.router.navigate(['home']);
        else
          this.router.navigate(['login']);
        b = false;
      }
      return b;
  }
  
}
