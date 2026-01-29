import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService implements CanActivate {

  constructor(private router: Router) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let role = sessionStorage.getItem('role');
    if (role == 'admin') {
      this.router.navigate(['/admin-dashboard']);
      return false
    }
    else {
      return true;
    }
  }
}

@Injectable({
  providedIn: 'root'
})
export class AuthGuardServiceAdmin {

  constructor(private router: Router) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let role = sessionStorage.getItem('role');
    if (role == 'admin') {

      return true
    }
    else {
      this.router.navigate(['/admin-login']);
      return true;
    }
  }
}

@Injectable({
  providedIn: 'root'
})
export class AuthGuardServiceSellerBuyer {

  constructor(private router: Router) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let role = sessionStorage.getItem('role');
    if (role == 'seller') {
      this.router.navigate(['/seller-dashboard']);
      return false
    }
    else if (role == 'buyer') {
      this.router.navigate(['/buyer-dashboard']);
      return false;
    }
    else {
      return true;
    }
  }
}

@Injectable({
  providedIn: 'root'
})
export class buyerAuthGuardService {

  constructor(private router: Router) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let role = sessionStorage.getItem('role');
    if (role == 'buyer') {

      return true
    }
    else {
      this.router.navigate(['/login']);
      return false;
    }

  }
}

@Injectable({
  providedIn: 'root'
})
export class sellerAuthGuardService {

  constructor(private router: Router) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let role = sessionStorage.getItem('role');
    if (role == 'seller') {

      return true
    }
    else {
      this.router.navigate(['/login']);
      return false;
    }

  }
}