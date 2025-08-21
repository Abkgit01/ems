import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee';

@Injectable({ providedIn: 'root' })
export class EmployeeListResolverService implements Resolve<Employee[] | string> {
  constructor(private employeeService: EmployeeService) {}

  resolve(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<Employee[] | string> {
    return this.employeeService.getEmployees().pipe(
      catchError((err) => of(err?.message ?? 'Failed to load employees'))
    );
  }
}
