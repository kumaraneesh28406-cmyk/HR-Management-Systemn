// // import { Component, computed } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule], // ✅ add RouterLink for template navigation
//   templateUrl: './profile.html',
// })
// export class Profile {

//   user; // optional type

//   constructor(private auth: AuthService) {
//     this.user = this.auth.getUser();   // ✅ works
//   }


//   // ✅ convert object → array for @for loop
//   userDetails = computed(() => {
//     const u = this.user();
//     if (!u) return [];
//     return [
//       { label: 'Name', value: u.name },
//       { label: 'Role', value: u.role },
//       { label: 'Department', value: u.department }
//     ];
//   });

//   logout() {
//     this.auth.logout();
//       this.router.navigate(['/login']);
//   }
// }
import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,],
  templateUrl: './profile.html',
})
export class Profile {

  user: any;

  // ✅ Router inject kiya
  constructor(
    private auth: AuthService,
    private router: Router   // 👈 add this
  ) {
    this.user = this.auth.getUser();
  }

  userDetails = computed(() => {
    const u = this.user();
    if (!u) return [];
    return [
      { label: 'Name', value: u.name },
      { label: 'Role', value: u.role },
      { label: 'Department', value: u.department }
    ];
  });

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']); // ✅ now works
  }
}



// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './profile.html',
//   styleUrls: ['./profile.css']
// })
// export class Profile {
//   user: any;

//   constructor(private auth: AuthService) {
//     this.user = this.auth.getUser();
//   }
// }