import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  
  private apiUrl = 'https://localhost:7138/api/Employee';

  constructor(private http: HttpClient) {}

  
  getEmployees() {
    return this.http.get<any[]>(this.apiUrl);
  }

 
  getEmployeeById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  
  addEmployee(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  
  updateEmployee(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  
  deleteEmployee(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}