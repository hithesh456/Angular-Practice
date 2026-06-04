import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employees = [
    {
      id: 1,
      name: 'John',
      email: 'john@gmail.com',
    },
  ];

  getEmployees() {
    return this.employees;
  }

  addEmployee(employee: any) {
    this.employees.push(employee);
  }

  updateEmployee(updatedEmployee: any) {
    const index = this.employees.findIndex((emp) => emp.id === updatedEmployee.id);

    if (index !== -1) {
      this.employees[index] = updatedEmployee;
    }
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter((emp) => emp.id !== id);
  }
}
