import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProfileDropdown } from '../navbar/profile-dropdown/profile-dropdown';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, ProfileDropdown],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-900 dark:to-slate-800 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      <nav class="fixed top-0 w-full z-50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-lg border-b border-white/50 dark:border-slate-700/50 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex-shrink-0 flex items-center cursor-pointer" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
              <span class="text-2xl font-bold text-teal-500 dark:text-teal-400">Smartfy</span>
            </div>
            <div class="hidden md:flex space-x-8">
              <a href="#inicio" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">Inicio</a>
              <a href="#cursos" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">Cursos</a>
              <a href="#beneficios" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">Beneficios</a>
              <a href="#planes" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">Planes</a>
            </div>
            
            <div class="flex items-center space-x-4">
              <ng-container *ngIf="user$ | async as user; else guestLinks">
                
                <app-profile-dropdown></app-profile-dropdown>
                </ng-container>
              
              <ng-template #guestLinks>
                <a routerLink="/login" class="text-slate-600 dark:text-slate-300 hover:text-teal-500 font-medium transition-colors">Iniciar sesión</a>
                <a routerLink="/register" class="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-full font-medium shadow-lg shadow-teal-500/30 transition-all transform hover:-translate-y-0.5">Registrarse</a>
              </ng-template>
            </div>
            </div>
        </div>
      </nav>

      <section id="inicio" class="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Aprende sin límites con <span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-600">Smartfy</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10">
          Tu suscripción estilo Netflix para la educación. Accede a cientos de cursos premium pagando una única cuota mensual. Cancela cuando quieras.
        </p>
        <a routerLink="/register" class="bg-teal-500 hover:bg-teal-600 text-white text-lg px-8 py-4 rounded-full font-semibold shadow-xl shadow-teal-500/40 transition-all transform hover:scale-105">
          Comienza tu mes gratis
        </a>
      </section>

      <section id="beneficios" class="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div *ngFor="let ben of beneficios" class="bg-white/30 dark:bg-slate-800/30 backdrop-blur-md border border-white/40 dark:border-slate-700/50 p-8 rounded-3xl shadow-xl">
            <div class="w-12 h-12 bg-teal-500/20 text-teal-500 rounded-2xl flex items-center justify-center mb-6 text-2xl">
              <span class="font-bold">{{ben.icon}}</span>
            </div>
            <h3 class="text-xl font-bold mb-3">{{ben.title}}</h3>
            <p class="text-slate-600 dark:text-slate-400">{{ben.desc}}</p>
          </div>
        </div>
      </section>

      <section id="cursos" class="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 class="text-3xl font-bold mb-10 text-center">Cursos Destacados</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div *ngFor="let i of [1,2,3,4]" class="group bg-white/40 dark:bg-slate-800/40 backdrop-blur-lg border border-white/50 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-teal-500/20 transition-all cursor-pointer">
            <div class="h-40 bg-slate-300 dark:bg-slate-700 w-full relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
              <div class="absolute bottom-4 left-4 z-20">
                <span class="bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded">Tecnología</span>
              </div>
            </div>
            <div class="p-5">
              <h4 class="font-bold text-lg mb-2 group-hover:text-teal-500 transition-colors">Desarrollo Web Fullstack {{i}}</h4>
              <p class="text-sm text-slate-500 dark:text-slate-400">40 horas • Nivel Avanzado</p>
            </div>
          </div>
        </div>
      </section>

      <section id="planes" class="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 class="text-3xl font-bold mb-10 text-center">Planes Simples y Transparentes</h2>
        <div class="flex flex-col md:flex-row justify-center items-center gap-8">
          <div class="w-full md:w-96 bg-white/20 dark:bg-slate-800/20 backdrop-blur-md border border-white/30 dark:border-slate-700/50 rounded-3xl p-8 shadow-2xl relative">
            <h3 class="text-2xl font-bold mb-2">Mensual</h3>
            <div class="text-5xl font-extrabold mb-6">$15<span class="text-lg text-slate-500 font-normal">/mes</span></div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-slate-700 dark:text-slate-300"><span class="text-teal-500 mr-2">✓</span> Acceso a todos los cursos</li>
              <li class="flex items-center text-slate-700 dark:text-slate-300"><span class="text-teal-500 mr-2">✓</span> Certificados digitales</li>
              <li class="flex items-center text-slate-700 dark:text-slate-300"><span class="text-teal-500 mr-2">✓</span> Soporte en comunidad</li>
            </ul>
            <button class="w-full py-3 rounded-full border-2 border-teal-500 text-teal-600 dark:text-teal-400 font-bold hover:bg-teal-500 hover:text-white transition-colors">Elegir Mensual</button>
          </div>

          <div class="w-full md:w-96 bg-gradient-to-b from-teal-500/90 to-teal-700/90 backdrop-blur-xl border border-teal-400 text-white rounded-3xl p-8 shadow-2xl shadow-teal-500/40 transform md:-translate-y-4 relative">
            <div class="absolute top-0 right-8 transform -translate-y-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Ahorras 20%</div>
            <h3 class="text-2xl font-bold mb-2">Anual</h3>
            <div class="text-5xl font-extrabold mb-6">$144<span class="text-lg text-teal-100 font-normal">/año</span></div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-teal-50"><span class="font-bold mr-2">✓</span> Todo el plan mensual</li>
              <li class="flex items-center text-teal-50"><span class="font-bold mr-2">✓</span> Descarga de recursos offline</li>
              <li class="flex items-center text-teal-50"><span class="font-bold mr-2">✓</span> Mentorías grupales mensuales</li>
            </ul>
            <button class="w-full py-3 rounded-full bg-white text-teal-600 font-bold hover:bg-slate-100 transition-colors shadow-lg">Elegir Anual</button>
          </div>
        </div>
      </section>

      <footer class="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center">
          <span class="text-xl font-bold text-teal-500">Smartfy</span>
          <p class="text-slate-500 text-sm mt-4 md:mt-0">© 2026 Smartfy. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  `
})
export class LandingComponent {
  // SECCIÓN MODIFICADA: Inyección del servicio
  private authService = inject(AuthService);
  user$ = this.authService.user$; // Exponemos el observable al template
  // FIN SECCIÓN MODIFICADA

  beneficios = [
    { icon: '♾️', title: 'Acceso Ilimitado', desc: 'Paga una suscripción y desbloquea el 100% de la biblioteca de cursos al instante.' },
    { icon: '🚀', title: 'Aprende a tu ritmo', desc: 'Sin horarios. Estudia cuando quieras y desde cualquier dispositivo.' },
    { icon: '💡', title: 'Contenido Actualizado', desc: 'Nuevos cursos añadidos todas las semanas con las últimas tecnologías.' }
  ];

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        // El estado de usuario se actualiza automáticamente por el servicio
      },
      error: (err) => {
        console.error('Error al cerrar sesión:', err);
      }
    });
  }
}