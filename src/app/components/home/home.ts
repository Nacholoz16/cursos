import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  NavbarComponent } from '../navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NavbarComponent, RouterLink],
  template: `<app-navbar></app-navbar>

<main class="min-h-screen bg-slate-50 dark:bg-slate-900 pt-24 pb-12">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-700">
      <ng-container *ngIf="user$ | async as user; else guestWelcome">
        <div class="flex flex-col md:flex-row items-center gap-6">
          <div class="relative">
            <div class="w-24 h-24 rounded-full bg-teal-500 flex items-center justify-center text-white text-4xl font-bold border-4 border-white dark:border-slate-700 shadow-lg overflow-hidden">
              <img *ngIf="user.profilePicture" [src]="user.profilePicture" alt="Avatar" class="w-full h-full object-cover">
              <span *ngIf="!user.profilePicture">{{ user.name.charAt(0) }}</span>
            </div>
            <div class="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
          </div>
          
          <div class="text-center md:text-left">
            <h1 class="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
              ¡Qué bueno verte, {{ user.name }}! 👋
            </h1>
            <p class="mt-2 text-slate-600 dark:text-slate-400 text-lg">
              Tienes el perfil de <span class="text-teal-500 font-semibold">{{ user.role }}</span>. 
              Hoy es un excelente día para continuar con tus cursos.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          <button class="flex items-center p-4 bg-teal-50 dark:bg-teal-900/20 border border-teal-100 dark:border-teal-800 rounded-2xl hover:bg-teal-100 transition-colors">
            <span class="text-2xl mr-4">📚</span>
            <div class="text-left">
              <p class="font-bold text-teal-800 dark:text-teal-300">Continuar Cursos</p>
              <p class="text-xs text-teal-600 dark:text-teal-500">Retoma donde te quedaste</p>
            </div>
          </button>
          </div>
      </ng-container>

      <ng-template #guestWelcome>
        <div class="text-center py-10">
          <h1 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Bienvenido a Smartfy</h1>
          <p class="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
            Inicia sesión para acceder a tu panel personalizado y ver el progreso de tus cursos.
          </p>
          <a [routerLink]="['/login']" class="cursor-pointer inline-block bg-teal-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-teal-600 transition-all">
            Ir al Login
          </a>
        </div>
      </ng-template>
    </div>

  </div>
</main>`

})
export class HomeComponent {
  private authService = inject(AuthService);
  // Obtenemos el observable del usuario para el saludo personalizado
  user$ = this.authService.user$;
}