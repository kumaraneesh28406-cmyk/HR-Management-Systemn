import {inject, Inject, Injectable  } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Employee {
  private http =inject(HttpClient);
  private apiUrl = 'http://localhost:3000/employees';

  getEmployees() {
    return this.http.get<any>(this.apiUrl);
  }

  addEmployee(data: any) {
    return this.http.post<any>(this.apiUrl, data);
  } 
updateEmployee(id: number, data: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }
  deleteEmployee(id: number) {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  
}
