import { Component, inject, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-profile-dropdown',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="relative" *ngIf="user$ | async as user">
      <div 
        (click)="toggleMenu($event)"
        class="flex items-center space-x-3 bg-white/50 dark:bg-slate-800/50 px-2 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm backdrop-blur-md cursor-pointer hover:bg-white/80 dark:hover:bg-slate-800/80 transition-colors"
      >
        <span 
          class="ml-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md"
          [ngClass]="{
            'bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-400': user.role === 'student',
            'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400': user.role === 'teacher'
          }"
        >
          {{ user.role || 'User' }}
        </span>

        <div class="flex items-center justify-center w-8 h-8 rounded-full bg-teal-500 text-white font-bold overflow-hidden border border-white/20 shadow-sm">
          <img *ngIf="user.profilePicture; else initial" [src]="user.profilePicture" alt="Perfil" class="w-full h-full object-cover">
          <ng-template #initial>{{ user.name.charAt(0).toUpperCase() }}</ng-template>
        </div>
        
        <span class="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-200 pl-1 pr-2 max-w-[120px] truncate">
          {{ user.name }}
        </span>
      </div>

      <div 
        *ngIf="isOpen" 
        class="absolute right-0 top-full mt-3 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl rounded-xl py-2 z-[100] flex flex-col"
      >
        <ng-container *ngIf="user.role === 'student'">
          <a routerLink="/mis-cursos" (click)="isOpen = false" class="px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Mis cursos</a>
          <a routerLink="/mi-progreso" (click)="isOpen = false" class="px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Mi progreso</a>
        </ng-container>
          <a routerLink="/home" (click)="isOpen = false" class="px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Home</a>
        <a routerLink="/mi-perfil" (click)="isOpen = false" class="px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Mi perfil</a>
        
        <hr class="my-1 border-slate-200 dark:border-slate-700">
        
        <button 
          (click)="logout()" 
          class="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-slate-700 transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  `
})
export class ProfileDropdown {
  private authService = inject(AuthService);
  private eRef = inject(ElementRef);
  
  user$ = this.authService.user$;
  isOpen = false;

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }

  toggleMenu(event: Event) {
    event.stopPropagation();
    this.isOpen = !this.isOpen;
  }

  logout() {
    this.isOpen = false;
    this.authService.logout().subscribe({
      error: (err) => console.error('Error al cerrar sesión:', err)
    });
  }
}