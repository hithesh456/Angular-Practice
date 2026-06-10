import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { EmployeeFormComponent } from '../employee-form/employee-form';
import { EmployeeTableComponent } from '../employee-table/employee-table';

import { EmployeeService } from '../services/employee.service';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EmployeeFormComponent, EmployeeTableComponent],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class EmployeesComponent implements OnInit {
  employeeForm: FormGroup;

  isEditMode = false;

  editId: number | null = null;

  employees: any[] = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private apiService: ApiService,
  ) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.apiService.getUsers().subscribe({
      next: (data: any) => {
        console.log('API Response:', data);

        this.employees = data.map((user: any) => ({
          id: user.id,
          name: user.name,
          email: user.email,
        }));
      },

      error: (err) => {
        console.error('API Error', err);

        this.loadEmployees();
      },
    });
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

    this.employees.push(newEmployee);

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
    const index = this.employees.findIndex((emp) => emp.id === this.editId);

    if (index !== -1) {
      this.employees[index] = {
        id: this.editId!,

        name: this.employeeForm.value.name,

        email: this.employeeForm.value.email,
      };
    }

    this.cancelEdit();
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter((emp) => emp.id !== id);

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
