import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class EmployeesComponent {
  employeeForm: FormGroup;

  isEditMode = false;

  editId: number | null = null;

  employees = [
    {
      id: 1,
      name: 'John',
      email: 'john@gmail.com',
    },
  ];

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],

      email: ['', [Validators.required, Validators.email]],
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
      id: this.employees.length + 1,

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

  cancelEdit() {
    this.isEditMode = false;

    this.editId = null;

    this.employeeForm.reset();
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter((emp) => emp.id !== id);

    if (this.editId === id) {
      this.cancelEdit();
    }
  }
}
