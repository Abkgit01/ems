import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Employee } from '../models/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from './employee.service';


@Component({
  selector: 'app-display-employee',
  templateUrl: './display-employee.component.html',
  styleUrls: ['./display-employee.component.scss']
})
export class DisplayEmployeeComponent implements OnInit {
  @Input() employee!: Employee;
  @Input() searchTerm!: string;
  @Output() notifyDelete: EventEmitter<number> = new EventEmitter<number>();
  confirmDelete = false;


  selectedEmployee!: number

  constructor(private _route: ActivatedRoute, private _router: Router, private _employeeService: EmployeeService) { }

  ngOnInit(): void {
    this._route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.selectedEmployee = idParam ? +idParam : 0;
    })
  }

  viewEmployee() {
    this._router.navigate(['/employees', this.employee.id], { queryParams: { 'searchTerm': this.searchTerm, 'testParam': 'testValue' } });

  }
  editEmployee() {
    this._router.navigate(['/edit', this.employee.id]);
  }
  deleteEmployee() {
    if (this.employee.id) {
      this._employeeService.deleteEmployee(this.employee.id).subscribe(
        () => console.log(`Employee with ID = ${this.employee.id} Deleted`),
        (err) => console.log(err)
      );
      this.notifyDelete.emit(this.employee.id);
    }
  }
}

