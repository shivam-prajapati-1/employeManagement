import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html'
})
export class EmployeeFormComponent {

  employee = {
    name: '',
    email: '',
    salary: 0
  };

  constructor(private empService: EmployeeService, private router: Router) {}

  submit() {
    this.empService.addEmployee(this.employee).subscribe(() => {
      alert("Employee Added");
      this.router.navigate(['/']);
    });
  }
}