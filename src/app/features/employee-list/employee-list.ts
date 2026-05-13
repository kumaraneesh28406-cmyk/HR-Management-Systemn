import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { signal, inject } from '@angular/core';
import { Employee } from '../../services/employee';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
[x: string]: any;
  private fb = inject(FormBuilder);
  private empservice = inject(Employee);
  employee = signal<any[]>([]);
  
  selectedEmployeeId = signal<number|null>(null);
  employeeForm = this.fb.group({
    id: [''],
    name: [''],
    role: [''],
    department: [''],
    email: ['']
  });

  ngOnInit() {
    this.loadEmployees();
  }

  search = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');

  page = signal(1);   
  pageSize = 10;

  // Filtering
  filteredEmployees = computed(() =>
    this.employee().filter(e =>
      e.name.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  // Sorting
  sortedEmployees = computed(() =>
    [...this.filteredEmployees()].sort((a,b) =>
      this.sortDirection() === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    )
  );

  // Pagination
  paginatedEmployees = computed(() => {
  const start = (this.page() - 1) * this.pageSize;
  return this.sortedEmployees().slice(start, start + this.pageSize);
});

  loadEmployees() {
    this.empservice.getEmployees().subscribe((data: any) => {
      this.employee.set(data);
    });
  }


  saveEmployee() {
    if (this.selectedEmployeeId() === null) {
      // Add new employee
      this.empservice.addEmployee(this.employeeForm.value).subscribe(() => {
        this.employeeForm.reset();
        this.loadEmployees();
        this.employeeForm.reset();
      })
    } else {
      // Update existing employee
      this.empservice.updateEmployee(
        this.selectedEmployeeId()!, 
        this.employeeForm.value).subscribe(() => {
          this.cancelEdit();
          this.loadEmployees();

        
        });     

      }
    }
    cancelEdit() {
      this.selectedEmployeeId.set(null);
      this.employeeForm.reset();
    }


  editEmployee(emp: any) {
    this.selectedEmployeeId.set(emp.id);
    this.employeeForm.setValue({ 
      id: emp.id, 
      name: emp.name,
      role: emp.role,
      department: emp.department,
      email: emp.email,
    });
  }
  deleteEmployee(id: number) {
    this.empservice.deleteEmployee(id).subscribe(() => {
      this.loadEmployees();
    });
  }
  updateSearch(value: string) {
    this.search.set(value);
    this.page.set(1||'not found'); // Reset to first page on new search
  }
}
