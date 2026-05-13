import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,              // ✅ required
  imports: [FormsModule],        // ✅ required for ngModel
  templateUrl: './login.html',
  styleUrls: ['./login.css'],    // ✅ correct property
})
export class Login {

  // ✅ Declare properties
  email: string = '';
  password: string = '';
  error: string = '';

  // ✅ Inject services
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  // ✅ Login method
  login() {
    this.auth.login(this.email, this.password).subscribe((users: any[]) => {
      if (users.length > 0) {
        this.auth.setUser(users[0]);
        this.router.navigate(['/profile']);
      } else {
        this.error = 'Invalid credentials';
      }
      
    });
  }
  
}