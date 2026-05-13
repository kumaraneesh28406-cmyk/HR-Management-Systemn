import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Leave } from '../../services/leave';

@Component({
  selector: 'app-leaves-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './leaves-list.html',
  styleUrls: ['./leaves-list.css'],
})
export class LeavesList {

  private fb = inject(FormBuilder);
  private leaveService = inject(Leave);

  // ✅ Signals
  leaves = signal<any[]>([]);
  selectedLeaveId = signal<number | null>(null);

  // ✅ Reactive Form
  leaveForm = this.fb.group({
    id: [''],
    employeeId: [''],
    reason: [''],
    status: ['']
  });

  ngOnInit() {
    this.loadLeaves();
  }

  // ✅ Load Leaves
  loadLeaves() {
    this.leaveService.getLeaves().subscribe((data: any) => {
      this.leaves.set(data);
    });
  }

  // ✅ Add / Update Leave
  saveLeave() {
    if (this.selectedLeaveId() === null) {
      // ➜ Add
      this.leaveService.addLeave(this.leaveForm.value).subscribe(() => {
        this.leaveForm.reset({ status: 'Pending' });
        this.loadLeaves();
      });
    } else {
      // ➜ Update
      this.leaveService.updateLeave(
        this.selectedLeaveId()!,
        this.leaveForm.value
      ).subscribe(() => {
        this.cancelEdit();
        this.loadLeaves();
      });
    }
  }

  // ✅ Edit Leave
  editLeave(leave: any) {
    this.selectedLeaveId.set(leave.id);
    this.leaveForm.setValue({
      id: leave.id,
      employeeId: leave.employeeId,
      reason: leave.reason,
      status: leave.status
    });
  }

  // ✅ Cancel Edit
  cancelEdit() {
    this.selectedLeaveId.set(null);
    this.leaveForm.reset({ status: 'Pending' });
  }
  updateStatus(leave: any, event: any) {
    const updatedStatus = event.target.value;
    this.leaveService.updateLeave(leave.id, { ...leave, status: updatedStatus }).subscribe(() => {
      this.loadLeaves();
    });
  }

  // ✅ Delete Leave
  deleteLeave(id: number) {
    this.leaveService.deleteLeave(id).subscribe(() => {
      this.loadLeaves();
    });
  }
}