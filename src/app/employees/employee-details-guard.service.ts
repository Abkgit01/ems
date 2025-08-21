import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { EmployeeService } from './employee.service';

@Injectable({ providedIn: 'root' })
export class EmployeeDetailsGuardService implements CanActivate {
  constructor(private _employeeService: EmployeeService, private _router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> {
    const id = Number(route.paramMap.get('id'));

    // quick reject on bad ids
    if (!Number.isFinite(id) || id <= 0) {
      return of(this._router.createUrlTree(['notfound']));
    }

    return this._employeeService.getEmployee(id).pipe(
      map(employee => (employee ? true : this._router.createUrlTree(['notfound']))),
      catchError(err => {
        console.error(err);
        return of(this._router.createUrlTree(['notfound']));
      })
    );
  }
}
