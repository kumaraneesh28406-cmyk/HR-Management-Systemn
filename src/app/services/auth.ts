import { Injectable, signal, computed, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/users';

  private currentUser = signal<any>(this.loadUser());

  isLoggedIn = computed(() => this.currentUser() !== null);

  constructor(private http: HttpClient) {
    effect(() => {
      const user = this.currentUser();
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    });
  }

  // 🔹 Login using fake API
  login(email: string, password: string) {
    return this.http.get<any[]>(`${this.apiUrl}?email=${email}&password=${password}`);
  }

  setUser(user: any) {
    this.currentUser.set(user);
  }

  logout() {
    this.currentUser.set(null);
  }

  getUser() {
    return this.currentUser;
  }

  private loadUser() {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  }
}