import { Component, OnInit } from '@angular/core';
import { EmployeeService } from './employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../models/employee';



@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.scss']
})
export class EmployeeDetailsComponent implements OnInit {
  private _id = 0;
  employee: Employee = new Employee;

  constructor(private _route: ActivatedRoute,
    private _employeeService: EmployeeService, private _router: Router) { }

  ngOnInit() {
    this._route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this._id = +id;
        this._employeeService.getEmployee(this._id).subscribe(
          (employee) => this.employee = employee,
          (err: any) => console.log(err)
        );
      }

    });
  }

  getNextEmployee() {
    if (this._id < 3) {
      this._id = this._id + 1;
    } else {
      this._id = 1;
    }

    this._router.navigate(['/employees', this._id], {
      queryParams: { 'newParam': 'newValue' },
      queryParamsHandling: 'merge'
    });
  }
}
