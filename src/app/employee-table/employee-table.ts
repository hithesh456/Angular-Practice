import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.css',
})
export class EmployeeTableComponent {
  @Input()
  employees: any[] = [];

  @Output()
  editEmployee = new EventEmitter<any>();

  @Output()
  deleteEmployee = new EventEmitter<number>();
}
