import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { EmployeeFormComponent } from '../employee-form/employee-form';
import { EmployeeTableComponent } from '../employee-table/employee-table';

import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EmployeeFormComponent, EmployeeTableComponent],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class EmployeesComponent {
  employeeForm: FormGroup;

  isEditMode = false;

  editId: number | null = null;

  employees: any[] = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
  ) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],

      email: ['', [Validators.required, Validators.email]],
    });

    this.loadEmployees();
  }

  loadEmployees() {
    this.employees = this.employeeService.getEmployees();
  }

  saveEmployee() {
    if (this.employeeForm.invalid) {
      return;
    }

    if (this.isEditMode) {
      this.updateEmployee();
    } else {
      this.addEmployee();
    }
  }

  addEmployee() {
    const newEmployee = {
      id: Date.now(),

      name: this.employeeForm.value.name,

      email: this.employeeForm.value.email,
    };

    this.employeeService.addEmployee(newEmployee);

    this.loadEmployees();

    this.employeeForm.reset();
  }

  editEmployee(emp: any) {
    this.isEditMode = true;

    this.editId = emp.id;

    this.employeeForm.patchValue({
      name: emp.name,
      email: emp.email,
    });
  }

  updateEmployee() {
    this.employeeService.updateEmployee({
      id: this.editId!,

      name: this.employeeForm.value.name,

      email: this.employeeForm.value.email,
    });

    this.loadEmployees();

    this.cancelEdit();
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id);

    this.loadEmployees();

    if (this.editId === id) {
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.isEditMode = false;

    this.editId = null;

    this.employeeForm.reset();
  }
}
