import { Component, Input, Output, EventEmitter } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeFormComponent {
  @Input()
  employeeForm!: FormGroup;

  @Input()
  isEditMode = false;

  @Output()
  save = new EventEmitter<void>();

  @Output()
  cancel = new EventEmitter<void>();
}
