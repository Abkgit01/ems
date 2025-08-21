// src/app/models/employee.model.ts

export class Employee {
  id?: number | null;
  name: string = '';
  gender: string = '';
  email?: string;
  phoneNumber?: string;
  contactPreference: string = '';
  dateOfBirth: any | null;
  department?: string | null = null;
  isActive: boolean = false;
  photoPath: string = '';
  password?: string | null = null;
  confirmPassword?: string | null = null
}
