import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { EmployeeFormComponent } from '../employee-form/employee-form';
import { EmployeeTableComponent } from '../employee-table/employee-table';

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

  employees: any[] = [];

  isEditMode = false;

  editId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
  ) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.apiService.getUsers().subscribe({
      next: (data: any) => {
        this.employees = data.map((user: any) => ({
          id: user.id,
          name: user.name,
          email: user.email,
        }));
      },
      error: (err) => {
        console.error(err);
      },
    });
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
      name: this.employeeForm.value.name,
      email: this.employeeForm.value.email,
    };

    this.apiService.createUser(newEmployee).subscribe({
      next: (response: any) => {
        this.employees.unshift({
          id: response.id || Date.now(),
          ...newEmployee,
        });

        this.employeeForm.reset();
      },

      error: (err) => {
        console.error(err);
      },
    });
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
    const updatedEmployee = {
      id: this.editId,

      name: this.employeeForm.value.name,

      email: this.employeeForm.value.email,
    };

    this.apiService.updateUser(updatedEmployee).subscribe({
      next: () => {
        const index = this.employees.findIndex((emp) => emp.id === this.editId);

        if (index !== -1) {
          this.employees[index] = updatedEmployee;
        }

        this.cancelEdit();
      },

      error: (err) => {
        console.error(err);
      },
    });
  }

  deleteEmployee(id: number) {
    this.apiService.deleteUser(id).subscribe({
      next: () => {
        this.employees = this.employees.filter((emp) => emp.id !== id);
      },

      error: (err) => {
        console.error(err);
      },
    });
  }

  cancelEdit() {
    this.isEditMode = false;

    this.editId = null;

    this.employeeForm.reset();
  }
}
