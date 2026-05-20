import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  name = '';
  email = '';

  // edit tracking
  isEditMode = false;
  editId: number | null = null;

  employees = signal<any[]>([
    { id: 1, name: 'John', email: 'john@gmail.com' },
    { id: 2, name: 'Anna', email: 'anna@gmail.com' },
  ]);

  // CREATE
  addEmployee() {
    const newEmp = {
      id: Date.now(),
      name: this.name,
      email: this.email,
    };

    this.employees.update((list) => [...list, newEmp]);

    this.resetForm();
  }

  // DELETE
  deleteEmployee(id: number) {
    this.employees.update((list) => list.filter((emp) => emp.id !== id));
  }

  // EDIT → load data into form
  editEmployee(emp: any) {
    this.name = emp.name;
    this.email = emp.email;

    this.isEditMode = true;
    this.editId = emp.id;
  }

  // UPDATE → save changes
  updateEmployee() {
    this.employees.update((list) =>
      list.map((emp) =>
        emp.id === this.editId ? { ...emp, name: this.name, email: this.email } : emp,
      ),
    );

    this.resetForm();
  }

  // reset form
  resetForm() {
    this.name = '';
    this.email = '';
    this.isEditMode = false;
    this.editId = null;
  }
}
