import { HttpClient } from '@angular/common/http';
import { Injectable ,inject} from '@angular/core';

@Injectable({
   providedIn: 'root',
})
export class Leave {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/leaves';
  getLeaves() {
    return this.http.get<any[]>(this.apiUrl);
  }

  applyLeave(leaveData: any) {
    return this.http.post(this.apiUrl, leaveData);
  }

  



addLeave(data: any) {
  return this.http.post(this.apiUrl, data);
}

updateLeave(id: number, data: any) {
  return this.http.put(`${this.apiUrl}/${id}`, data);
}

deleteLeave(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}
