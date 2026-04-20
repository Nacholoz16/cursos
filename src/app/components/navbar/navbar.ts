import { Component, inject, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { map } from 'rxjs';
import { ProfileDropdown } from './profile-dropdown/profile-dropdown';

interface NavRoute {
  label: string;
  path: string;
  roles: string[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, ProfileDropdown],
  template: `
    <nav class="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          
          <div class="flex-shrink-0 flex items-center cursor-pointer" [routerLink]="['/']">
            <span class="text-2xl font-bold text-teal-500 dark:text-teal-400">Smartfy</span>
          </div>

          <div class="hidden md:flex flex-1 items-center justify-center px-8 gap-6">
            
            <ng-container *ngIf="(user$ | async)?.role === 'student'">
              
              <div class="relative">
                <button (click)="toggleCategoryMenu($event)" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 font-medium flex items-center gap-1 transition-colors">
                  Categorías
                  <svg class="w-4 h-4 transition-transform duration-200" [class.rotate-180]="isCategoryMenuOpen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                
                <div *ngIf="isCategoryMenuOpen" class="absolute top-full mt-4 w-56 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl rounded-xl py-2 z-50">
                  <a routerLink="/categorias/desarrollo" (click)="closeMenus()" class="block px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Desarrollo Web</a>
                  <a routerLink="/categorias/data" (click)="closeMenus()" class="block px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Data Science</a>
                  <a routerLink="/categorias/diseno" (click)="closeMenus()" class="block px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Diseño UI/UX</a>
                </div>
              </div>

              <div class="relative w-full max-w-md">
                <input type="text" placeholder="Buscar cursos..." class="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-700 dark:text-slate-200 transition-all shadow-inner">
                <svg class="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
            </ng-container>

            <ng-container *ngFor="let route of filteredRoutes$ | async">
              <a [routerLink]="route.path" 
                 routerLinkActive="text-teal-500 font-semibold"
                 class="text-slate-600 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
                {{ route.label }}
              </a>
            </ng-container>
          </div>
          
          <div class="hidden md:flex items-center justify-end flex-shrink-0 min-w-[200px]">
            <ng-container *ngIf="user$ | async as user; else guestLinks">
              <app-profile-dropdown></app-profile-dropdown>
            </ng-container>
            
            <ng-template #guestLinks>
              <div class="flex items-center space-x-4">
                <a routerLink="/login" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 font-medium transition-colors whitespace-nowrap">Iniciar sesión</a>
                <a routerLink="/register" class="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-full font-medium shadow-md transition-all transform hover:-translate-y-0.5 whitespace-nowrap">Registrarse</a>
              </div>
            </ng-template>
          </div>

          <div class="flex items-center md:hidden">
            <button (click)="toggleMobileMenu()" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 focus:outline-none p-2">
              <svg *ngIf="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              <svg *ngIf="isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="isMobileMenuOpen" class="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 shadow-xl max-h-[80vh] overflow-y-auto">
        <div class="px-4 pt-4 pb-6 space-y-4">
          
          <ng-container *ngIf="user$ | async as user; else mobileGuestLinks">
            
            <ng-container *ngIf="user.role === 'student'">
              <div class="relative w-full">
                <input type="text" placeholder="Buscar cursos..." class="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 dark:text-slate-200">
                <svg class="w-4 h-4 absolute left-4 top-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>

              <div class="pt-2">
                <p class="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Categorías</p>
                <div class="flex flex-col space-y-1">
                  <a routerLink="/categorias/desarrollo" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Desarrollo Web</a>
                  <a routerLink="/categorias/data" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Data Science</a>
                  <a routerLink="/categorias/diseno" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Diseño UI/UX</a>
                </div>
              </div>
            </ng-container>

            <div class="pt-2" *ngIf="user.role !== 'student'">
              <p class="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menú</p>
              <div class="flex flex-col space-y-1">
                <ng-container *ngFor="let route of filteredRoutes$ | async">
                  <a [routerLink]="route.path" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">{{ route.label }}</a>
                </ng-container>
              </div>
            </div>

            <hr class="border-slate-200 dark:border-slate-800 my-4">

            <div>
              <div class="flex items-center px-3 mb-4">
                <div class="flex items-center justify-center w-10 h-10 rounded-full bg-teal-500 text-white font-bold overflow-hidden border border-white/20 mr-3">
                  <img *ngIf="user.profilePicture; else initialMob" [src]="user.profilePicture" alt="Perfil" class="w-full h-full object-cover">
                  <ng-template #initialMob>{{ user.name.charAt(0).toUpperCase() }}</ng-template>
                </div>
                <div>
                  <p class="font-medium text-slate-800 dark:text-slate-100">{{ user.name }}</p>
                  <p class="text-xs text-teal-500 uppercase font-bold">{{ user.role }}</p>
                </div>
              </div>
              
              <div class="flex flex-col space-y-1">
                <ng-container *ngIf="user.role === 'student'">
                  <a routerLink="/mis-cursos" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Mis cursos</a>
                  <a routerLink="/mi-progreso" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Mi progreso</a>
                </ng-container>
                <a routerLink="/mi-perfil" (click)="toggleMobileMenu()" class="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Mi perfil</a>
                <button (click)="logout(); toggleMobileMenu()" class="w-full text-left px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-slate-800 transition-colors mt-2 font-medium">
                  Cerrar sesión
                </button>
              </div>
            </div>

          </ng-container>
          
          <ng-template #mobileGuestLinks>
            <div class="flex flex-col space-y-3 pt-2">
              <a routerLink="/login" (click)="toggleMobileMenu()" class="w-full text-center py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Iniciar sesión</a>
              <a routerLink="/register" (click)="toggleMobileMenu()" class="w-full text-center py-3 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition-colors shadow-md">Registrarse</a>
            </div>
          </ng-template>

        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private eRef = inject(ElementRef);
  
  user$ = this.authService.user$;

  isCategoryMenuOpen = false;
  isMobileMenuOpen = false;

  private allRoutes: NavRoute[] = [
    { label: 'Mis Cursos', path: '/teacher/cursos', roles: ['teacher'] },
    { label: 'Crear curso', path: '/teacher/crear', roles: ['teacher'] },
    { label: 'Estadísticas', path: '/teacher/estadisticas', roles: ['teacher'] }
  ];

  filteredRoutes$ = this.user$.pipe(
    map(user => {
      const userRole = user?.role || 'guest';
      return this.allRoutes.filter(route => 
        route.roles.includes('all') || route.roles.includes(userRole)
      );
    })
  );

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }

  toggleCategoryMenu(event: Event) {
    event.stopPropagation();
    this.isCategoryMenuOpen = !this.isCategoryMenuOpen;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    if (this.isMobileMenuOpen) this.closeMenus();
  }

  closeMenus() {
    this.isCategoryMenuOpen = false;
  }

  logout() {
    this.authService.logout().subscribe({
      error: (err) => console.error('Error al cerrar sesión:', err)
    });
  }
}