import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { EmployeeList } from './features/employee-list/employee-list';
import { LeavesList } from './features/leaves-list/leaves-list';
import { Profile } from './features/profile/profile';
import { Login } from './features/login/login';
import { authGuard } from './auth-guard';

export const routes: Routes = [
   {
 path: 'dashboard',
component: Dashboard,
 canActivate: [authGuard],
 },
 //{
//path: 'dashboard',
//component: Dashboard},

    {path: "employees", component:EmployeeList},
    {path: "leaves", component:LeavesList},
    {path: "profile", component: Profile},
    {path: "login", component: Login},
];
