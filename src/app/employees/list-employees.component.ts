import { Component, OnInit } from '@angular/core';
import { Employee } from '../models/employee';
import { EmployeeService } from './employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  templateUrl: './list-employees.component.html',
  styleUrls: ['./list-employees.component.scss']
})
export class ListEmployeesComponent implements OnInit {

  employees: Employee[] = [];
  filteredEmployees!: Employee[];

  private _searchTerm!: string;
  error!: string;

  get searchTerm(): string {
    return this._searchTerm;
  }

  set searchTerm(value: string) {
    this._searchTerm = value;
    this.filteredEmployees = this.filterEmployees(value);
  }

  constructor(private _route: ActivatedRoute) {
    //this.employees = this._route.snapshot.data['employeeList'];
        const resolvedData: string | Employee[] = this._route.snapshot.data['employeeList'];
        if (Array.isArray(resolvedData)) {
          this.employees = resolvedData;
        } else {
          this.error = resolvedData;
        }
    this.searchTerm = (this._route.snapshot.queryParamMap.get('searchTerm') ?? '').trim();

  }

  ngOnInit(): void {
  }

  filterEmployees(searchString: string) {
    return this.employees.filter(employee =>
      employee.name.toLowerCase().indexOf(searchString.toLowerCase()) !== -1);
  }

  onDeleteNotification(id: number) {
    const i = this.filteredEmployees.findIndex(e => e.id === id);
    if (i !== -1) {
      this.filteredEmployees.splice(i, 1);
    }
  }
}

