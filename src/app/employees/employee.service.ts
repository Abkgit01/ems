import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';
import { Observable, of, delay, throwError, catchError } from 'rxjs';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { } from '@angular/common/http';
@Injectable()
export class EmployeeService {
  private readonly baseUrl = 'http://localhost:3000/employees';
  private readonly json = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };

  constructor(private httpClient: HttpClient) {
  }

  getEmployee(id: number): Observable<Employee> {
    return this.httpClient.get<Employee>(`${this.baseUrl}/${id}`)
        .pipe(catchError(this.handleError));
}
  
  getEmployees(): Observable<Employee[]> {
    return this.httpClient.get<Employee[]>(`${this.baseUrl}`)
      .pipe(catchError(err => this.handleError(err)));
  }

  save(employee: Employee): Observable<Employee> {
    const isNew = employee.id == null || employee.id === 0;

    if (isNew) {
      const payload = { ...employee } as any;
      delete payload.id;

      return this.httpClient
        .post<Employee>(`${this.baseUrl}/employees`, payload, this.json)
        .pipe(catchError(this.handleError));
    } else {
      return this.httpClient
        .put<Employee>(`${this.baseUrl}/employees/${employee.id}`, employee, this.json)
        .pipe(catchError(this.handleError));
    }
  }

updateEmployee(employee: Employee): Observable<void> {
    return this.httpClient.put<void>(`${this.baseUrl}/${employee.id}`, employee, this.json)
    .pipe(catchError(this.handleError));
}

addEmployee(employee: Employee): Observable<Employee> {
    return this.httpClient.post<Employee>(this.baseUrl, employee, this.json)
    .pipe(catchError(this.handleError));
}


  deleteEmployee(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/${id}`)
        .pipe(catchError(this.handleError));
}

  private handleError(error: HttpErrorResponse): Observable<never> {
    if (error.error instanceof ErrorEvent) {
      // Client-side / network error
      console.error('Client Side Error:', error.error.message);
    } else {
      // Server-side error
      console.error('Server Side Error:', {
        status: error.status,
        message: error.message,
        error: error.error
      });
    }

    // Send a user-friendly message downstream
    return throwError(() => new Error(
      'There is a problem with the service. We are notified & working on it. Please try again later.'
    ));
  }
}