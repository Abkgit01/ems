import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Department } from '../models/department';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { Employee } from '../models/employee';
import { EmployeeService } from './employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styles: [
  ]
})
export class CreateEmployeeComponent implements OnInit {
  @ViewChild('employeeForm') public createEmployeeForm!: NgForm;

  panelTitle!: string;

  datePickerConfig: Partial<BsDatepickerConfig>;


  constructor(private _route: ActivatedRoute,
    private _employeeService: EmployeeService,
    private _router: Router) {
    this.datePickerConfig = Object.assign({},
      {
        containerClass: 'theme-dark-blue',
        showWeekNumbers: true,
        dateInputFormat: 'DD/MM/YYYY'
      });
  }

  ngOnInit() {
    this._route.paramMap.subscribe(parameterMap => {
      var strId = parameterMap.get('id');
      if (strId) {
        const id = +strId;
        this.getEmployee(id);
      }
    });
  }
  previewPhoto = false;

  departments: Department[] = [
    { id: 1, name: 'Help Desk' },
    { id: 2, name: 'HR' },
    { id: 3, name: 'IT' },
    { id: 4, name: 'Payroll' }
  ];

  employee: Employee = {
    id: 0,
    name: '',
    email: '',
    phoneNumber: '',
    contactPreference: '',
    gender: '',
    isActive: false,
    department: 'select',
    dateOfBirth: new Date(2025, 0, 30),
    photoPath: '',
    password: '',
    confirmPassword: ''
  }



 saveEmployee(empForm: NgForm): void {
  if (this.employee.id == null) {
    console.log(this.employee);
    this._employeeService.addEmployee(this.employee).subscribe(
      (data: Employee) => {
        console.log(data);
        empForm.reset();
        this._router.navigate(['list']);
      },
      (error: any) => { console.log(error); }
    );
  } else {
    this._employeeService.updateEmployee(this.employee).subscribe(
      () => {
        empForm.reset();
        this._router.navigate(['list']);
      },
      (error: any) => { console.log(error); }
    );
  }
}
  togglePhotoPreview() {
    this.previewPhoto = !this.previewPhoto;
  }

  private getEmployee(id: number) {
  if (id === 0) {
    this.employee = {
      id: null, name: '', gender: '', contactPreference: '',
      phoneNumber: '', email: '', dateOfBirth: null, department: null,
      isActive: false, photoPath: ''
    };
    this.createEmployeeForm.reset();
    this.panelTitle = 'Create Employee';
  } else {
    this._employeeService.getEmployee(id).subscribe(
      (employee) => { this.employee = employee; },
      (err: any) => console.log(err)
    );
    this.panelTitle = 'Edit Employee';
  }
}
}


