import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { authGuard } from './guards/auth.guard';
import { HomeComponent } from './components/home/home';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [
{ 
    path: '', 
    component: LandingComponent
  },
  { 
    path: 'login', 
    component: LoginComponent,
    canActivate: [guestGuard] // Bloqueado para usuarios activos
  },
  { 
    path: 'register', 
    component: RegisterComponent,
    canActivate: [guestGuard] // Bloqueado para usuarios activos
  },
  { 
    path: 'home', 
    component: HomeComponent, 
    canActivate: [authGuard] 
  },
  { path: '**', redirectTo: '' }
];