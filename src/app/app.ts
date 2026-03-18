import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  host: {
    '(window:scroll)': 'onWindowScroll()'
  },
  template: `
    <div class="min-h-screen bg-black font-sans selection:bg-brand selection:text-black">
      
      <!-- Navigation -->
      <nav 
        class="fixed w-full z-50 transition-all duration-300 border-b"
        [class.bg-black]="scrolled()"
        [class.bg-transparent]="!scrolled()"
        [class.border-white]="scrolled() ? 'border-opacity-10' : 'border-opacity-0'"
        [class.backdrop-blur-md]="scrolled()"
        [class.py-4]="scrolled()"
        [class.py-6]="!scrolled()"
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <!-- Logo -->
          <button class="flex items-center gap-3 cursor-pointer text-left" (click)="scrollTo('inicio')">
            <img src="/logo.png" alt="Cesar Gym Logo" class="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-brand bg-zinc-950 p-0.5 md:p-1 object-cover" />
            <div class="flex flex-col leading-none mt-1">
              <span class="font-display text-3xl md:text-4xl tracking-wider text-white uppercase leading-none">Cesar <span class="text-brand">Gym</span></span>
              <span class="text-[9px] md:text-[11px] font-sans font-bold tracking-[0.3em] text-zinc-400 uppercase mt-1">Real Trainer</span>
            </div>
          </button>

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center gap-8 text-sm font-bold tracking-widest uppercase">
            <button (click)="scrollTo('inicio')" class="text-zinc-300 hover:text-brand transition-colors">Inicio</button>
            <button (click)="scrollTo('nosotros')" class="text-zinc-300 hover:text-brand transition-colors">Nosotros</button>
            <button (click)="scrollTo('servicios')" class="text-zinc-300 hover:text-brand transition-colors">Servicios</button>
            <button (click)="scrollTo('comunidad')" class="text-zinc-300 hover:text-brand transition-colors">Comunidad</button>
            <button (click)="scrollTo('planes')" class="text-zinc-300 hover:text-brand transition-colors">Planes</button>
          </div>

          <!-- CTA Button -->
          <div class="hidden md:block">
            <button (click)="scrollTo('contacto')" class="bg-brand hover:bg-orange-600 text-black font-display text-xl py-2 px-8 rounded-sm transition-all uppercase tracking-wider hover:scale-105 active:scale-95">
              Únete Hoy
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button class="md:hidden text-white" (click)="mobileMenuOpen.set(!mobileMenuOpen())">
            <mat-icon class="text-3xl">{{ mobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>

        <!-- Mobile Menu Dropdown -->
        @if (mobileMenuOpen()) {
          <div class="md:hidden absolute top-full left-0 w-full bg-zinc-950/95 backdrop-blur-xl border-b border-white/10 py-6 px-6 flex flex-col gap-6 shadow-2xl">
            <button (click)="scrollTo('inicio'); mobileMenuOpen.set(false)" class="text-left text-zinc-300 hover:text-brand font-bold uppercase tracking-widest text-lg">Inicio</button>
            <button (click)="scrollTo('nosotros'); mobileMenuOpen.set(false)" class="text-left text-zinc-300 hover:text-brand font-bold uppercase tracking-widest text-lg">Nosotros</button>
            <button (click)="scrollTo('servicios'); mobileMenuOpen.set(false)" class="text-left text-zinc-300 hover:text-brand font-bold uppercase tracking-widest text-lg">Servicios</button>
            <button (click)="scrollTo('comunidad'); mobileMenuOpen.set(false)" class="text-left text-zinc-300 hover:text-brand font-bold uppercase tracking-widest text-lg">Comunidad</button>
            <button (click)="scrollTo('planes'); mobileMenuOpen.set(false)" class="text-left text-zinc-300 hover:text-brand font-bold uppercase tracking-widest text-lg">Planes</button>
            <button (click)="scrollTo('contacto'); mobileMenuOpen.set(false)" class="bg-brand text-black font-display text-lg py-4 px-8 rounded-sm uppercase tracking-wider mt-2 text-center">Únete Hoy</button>
          </div>
        }
      </nav>

      <!-- Hero Section -->
      <section id="inicio" class="relative min-h-[100svh] flex items-center justify-center pt-24 md:pt-20 overflow-hidden">
        <!-- Background Image with Overlay -->
        <div class="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" alt="Gym Background" class="w-full h-full object-cover opacity-40" referrerpolicy="no-referrer" />
          <div class="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
          <!-- Radial gradient for center focus -->
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80"></div>
        </div>

        <div class="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <div class="inline-flex items-center justify-center gap-2 px-4 py-1.5 md:px-6 md:py-2 rounded-full border border-white/10 bg-black/50 text-zinc-300 font-bold text-[10px] md:text-sm uppercase tracking-[0.15em] mb-4 md:mb-3 backdrop-blur-md">
            <mat-icon class="text-brand !w-4 !h-4 !text-[16px] md:!w-5 md:!h-5 md:!text-[20px]">fitness_center</mat-icon>
            <span>Tu mejor versión empieza aquí</span>
          </div>
          
          <h1 class="font-display text-5xl sm:text-7xl md:text-9xl lg:text-[11rem] text-white uppercase leading-[0.85] mb-2 tracking-tighter drop-shadow-2xl">
            Cesar <span class="text-brand">Gym</span>
          </h1>
          <p class="font-display text-lg sm:text-3xl md:text-5xl text-zinc-300 uppercase tracking-[0.3em] mb-6 md:mb-8 drop-shadow-lg">
            Real Trainer
          </p>
          
          <p class="text-sm md:text-xl text-zinc-400 max-w-2xl mx-auto mb-8 md:mb-12 font-light leading-relaxed px-4 md:px-0">
            Resultados reales con entrenamiento profesional. Únete a la comunidad de fitness más fuerte de Armenia y transforma tu cuerpo y mente.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center w-full sm:w-auto mt-2 md:mt-4">
            <button (click)="scrollTo('contacto')" class="bg-brand text-black font-display text-base md:text-xl py-3 md:py-4 px-6 md:px-10 rounded-sm transition-all uppercase tracking-widest md:hover:bg-orange-600 flex items-center justify-center gap-2 w-full sm:w-auto">
              Empezar Ahora <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
            <button (click)="scrollTo('nosotros')" class="bg-black border border-zinc-800 text-white font-display text-base md:text-xl py-3 md:py-4 px-6 md:px-10 rounded-sm transition-all uppercase tracking-widest md:hover:bg-zinc-900 flex items-center justify-center gap-2 w-full sm:w-auto">
              Conocer Más
            </button>
          </div>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-zinc-500 opacity-50">
          <mat-icon>keyboard_arrow_down</mat-icon>
        </div>
      </section>

      <!-- About Section -->
      <section id="nosotros" class="py-16 md:py-32 bg-zinc-950 relative border-t border-white/5">
        <!-- Decorative elements -->
        <div class="absolute top-0 left-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
            
            <!-- Image Side -->
            <div class="relative order-2 lg:order-1 group">
              <div class="hidden md:block absolute inset-0 border-2 border-brand rounded-sm transform translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
              <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" alt="Cesar Trainer" class="relative rounded-sm w-full object-cover aspect-[4/5] grayscale-0 md:grayscale md:group-hover:grayscale-0 md:transition-all md:duration-700 z-10 shadow-2xl" referrerpolicy="no-referrer" />
              
              <!-- Floating Badge -->
              <div class="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-zinc-900 border border-white/10 p-4 md:p-6 rounded-sm z-20 shadow-2xl">
                <p class="font-display text-4xl md:text-6xl text-brand leading-none">25</p>
                <p class="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-400 mt-1 md:mt-2">Años de<br>Experiencia</p>
              </div>
            </div>

            <!-- Text Side -->
            <div class="order-1 lg:order-2">
              <div class="flex items-center gap-4 mb-6">
                <mat-icon class="text-brand">person</mat-icon>
                <span class="text-brand font-bold uppercase tracking-widest text-sm">El Entrenador</span>
              </div>
              <h2 class="font-display text-4xl md:text-7xl text-white uppercase mb-6 md:mb-8 leading-none">Conoce a <br><span class="text-brand">César</span></h2>
              
              <div class="space-y-4 md:space-y-6 text-zinc-400 text-base md:text-lg font-light leading-relaxed mb-8 md:mb-10">
                <p>
                  <strong class="text-white font-medium">¡Bienvenidos!</strong> Mi nombre es César y soy un entrenador personal y fisicoculturista con más de dos décadas de experiencia en el campo del fitness.
                </p>
                <p>
                  Soy un apasionado por ayudar a las personas a mejorar su salud y bienestar a través del ejercicio disciplinado y una alimentación saludable. Mi enfoque no es solo estético, sino integral.
                </p>
                <p class="italic border-l-4 border-brand pl-4 text-zinc-300">
                  "Aquí encontrarán rutinas de entrenamiento, consejos y motivación para alcanzar sus objetivos físicos y mentales. ¡Acompáñame en mi viaje hacia una vida más activa y saludable!"
                </p>
              </div>

              <!-- Stats -->
              <div class="grid grid-cols-2 gap-6 md:gap-8 pt-6 md:pt-8 border-t border-white/10">
                <div>
                  <p class="font-display text-4xl md:text-5xl text-white mb-1">433<span class="text-brand">k+</span></p>
                  <p class="text-[10px] md:text-xs text-zinc-500 font-bold uppercase tracking-widest">Suscriptores YouTube</p>
                </div>
                <div>
                  <p class="font-display text-4xl md:text-5xl text-white mb-1">50<span class="text-brand">k+</span></p>
                  <p class="text-[10px] md:text-xs text-zinc-500 font-bold uppercase tracking-widest">Seguidores Redes</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- Services Section -->
      <section id="servicios" class="py-16 md:py-32 bg-black relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div class="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <div class="flex items-center justify-center gap-4 mb-4 md:mb-6">
              <mat-icon class="text-brand">star</mat-icon>
              <span class="text-brand font-bold uppercase tracking-widest text-xs md:text-sm">Lo Que Ofrecemos</span>
              <mat-icon class="text-brand">star</mat-icon>
            </div>
            <h2 class="font-display text-4xl md:text-7xl text-white uppercase mb-4 md:mb-6">Nuestros <span class="text-brand">Servicios</span></h2>
            <p class="text-zinc-400 text-base md:text-lg font-light">Instalaciones de primer nivel y programas diseñados para llevarte al límite y conseguir resultados reales.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <!-- Service 1 -->
            <div class="group bg-zinc-950 border border-white/5 p-6 md:p-10 md:hover:border-brand/50 md:transition-all md:duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 md:group-hover:bg-brand/20 md:transition-all"></div>
              <mat-icon class="text-brand text-4xl md:text-5xl mb-4 md:mb-6" style="height: 48px; width: 48px; font-size: 48px;">fitness_center</mat-icon>
              <h3 class="font-display text-2xl md:text-3xl text-white uppercase mb-3 md:mb-4">Musculación</h3>
              <p class="text-zinc-400 font-light leading-relaxed mb-6">Equipamiento de última generación para hipertrofia, fuerza y acondicionamiento físico general.</p>
              <div class="h-[1px] w-full bg-white/10 md:group-hover:bg-brand/50 md:transition-colors"></div>
            </div>

            <!-- Service 2 -->
            <div class="group bg-zinc-950 border border-white/5 p-6 md:p-10 md:hover:border-brand/50 md:transition-all md:duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 md:group-hover:bg-brand/20 md:transition-all"></div>
              <mat-icon class="text-brand text-4xl md:text-5xl mb-4 md:mb-6" style="height: 48px; width: 48px; font-size: 48px;">directions_run</mat-icon>
              <h3 class="font-display text-2xl md:text-3xl text-white uppercase mb-3 md:mb-4">Cardio & GAP</h3>
              <p class="text-zinc-400 font-light leading-relaxed mb-6">Zonas dedicadas al trabajo cardiovascular y clases específicas de Glúteos, Abdomen y Piernas.</p>
              <div class="h-[1px] w-full bg-white/10 md:group-hover:bg-brand/50 md:transition-colors"></div>
            </div>

            <!-- Service 3 -->
            <div class="group bg-zinc-950 border border-white/5 p-6 md:p-10 md:hover:border-brand/50 md:transition-all md:duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 md:group-hover:bg-brand/20 md:transition-all"></div>
              <mat-icon class="text-brand text-4xl md:text-5xl mb-4 md:mb-6" style="height: 48px; width: 48px; font-size: 48px;">restaurant_menu</mat-icon>
              <h3 class="font-display text-2xl md:text-3xl text-white uppercase mb-3 md:mb-4">Nutrición</h3>
              <p class="text-zinc-400 font-light leading-relaxed mb-6">Asesoría nutricional para complementar tu entrenamiento y maximizar tus resultados físicos.</p>
              <div class="h-[1px] w-full bg-white/10 md:group-hover:bg-brand/50 md:transition-colors"></div>
            </div>
            
            <!-- Service 4 -->
            <div class="group bg-zinc-950 border border-white/5 p-6 md:p-10 md:hover:border-brand/50 md:transition-all md:duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 md:group-hover:bg-brand/20 md:transition-all"></div>
              <mat-icon class="text-brand text-4xl md:text-5xl mb-4 md:mb-6" style="height: 48px; width: 48px; font-size: 48px;">groups</mat-icon>
              <h3 class="font-display text-2xl md:text-3xl text-white uppercase mb-3 md:mb-4">Súper Clases</h3>
              <p class="text-zinc-400 font-light leading-relaxed mb-6">Clases grupales dinámicas y motivadoras dirigidas por instructores expertos para todos los niveles.</p>
              <div class="h-[1px] w-full bg-white/10 md:group-hover:bg-brand/50 md:transition-colors"></div>
            </div>

            <!-- Service 5 -->
            <div class="group bg-zinc-950 border border-white/5 p-6 md:p-10 md:hover:border-brand/50 md:transition-all md:duration-300 relative overflow-hidden lg:col-span-2">
              <div class="hidden md:block absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 md:group-hover:bg-brand/20 md:transition-all"></div>
              <div class="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div>
                  <mat-icon class="text-brand text-4xl md:text-5xl mb-4 md:mb-6" style="height: 48px; width: 48px; font-size: 48px;">psychology</mat-icon>
                  <h3 class="font-display text-2xl md:text-3xl text-white uppercase mb-3 md:mb-4">Entrenamiento Personalizado</h3>
                  <p class="text-zinc-400 font-light leading-relaxed mb-6 max-w-xl">La experiencia de César a tu disposición. Rutinas adaptadas a tus objetivos específicos, corrección de técnica y motivación constante para asegurar tu progreso.</p>
                </div>
                <button (click)="scrollTo('contacto')" class="bg-white text-black hover:bg-brand font-bold py-3 px-8 rounded-sm transition-colors uppercase tracking-widest text-sm whitespace-nowrap">
                  Solicitar Info
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- Community / Social Proof Section -->
      <section id="comunidad" class="py-16 md:py-32 bg-zinc-950 border-y border-white/5 overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
            <div class="max-w-2xl">
              <h2 class="font-display text-4xl md:text-7xl text-white uppercase mb-4">Únete a la <span class="text-brand">Comunidad</span></h2>
              <p class="text-zinc-400 text-base md:text-lg font-light">Más de medio millón de personas ya siguen nuestros consejos y rutinas. Sé parte del movimiento Real Trainer.</p>
            </div>
            <div class="flex gap-4">
              <a href="https://www.youtube.com/@CesarGym" target="_blank" class="w-14 h-14 rounded-full bg-[#111] border border-zinc-800 flex items-center justify-center text-white md:hover:bg-[#FF0000] md:hover:border-[#FF0000] md:transition-all group">
                <svg class="w-6 h-6 md:group-hover:scale-110 md:transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://instagram.com/cesargymrealtrainer_" target="_blank" class="w-14 h-14 rounded-full bg-[#111] border border-zinc-800 flex items-center justify-center text-white md:hover:bg-gradient-to-tr md:hover:from-[#f09433] md:hover:via-[#e6683c] md:hover:to-[#bc1888] md:hover:border-transparent md:transition-all group">
                <svg class="w-6 h-6 md:group-hover:scale-110 md:transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="https://tiktok.com/@cesargym_realtrainer" target="_blank" class="w-14 h-14 rounded-full bg-[#111] border border-zinc-800 flex items-center justify-center text-white md:hover:bg-white md:hover:text-black md:transition-all group">
                <svg class="w-6 h-6 md:group-hover:scale-110 md:transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.04-.1z"/></svg>
              </a>
            </div>
          </div>

          <!-- Key Benefits / Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-10 md:mt-16 border-t border-white/5 pt-8 md:pt-12">
            <div class="flex flex-col items-center justify-center p-4 md:p-6 bg-zinc-900/30 rounded-sm border border-white/5 md:hover:border-brand/30 transition-colors">
              <mat-icon class="text-brand mb-2 md:mb-3 !w-8 !h-8 !text-[32px]">verified</mat-icon>
              <p class="text-[10px] md:text-xs text-white font-bold uppercase tracking-widest text-center">Resultados Reales</p>
            </div>
            <div class="flex flex-col items-center justify-center p-4 md:p-6 bg-zinc-900/30 rounded-sm border border-white/5 md:hover:border-brand/30 transition-colors">
              <mat-icon class="text-brand mb-2 md:mb-3 !w-8 !h-8 !text-[32px]">fitness_center</mat-icon>
              <p class="text-[10px] md:text-xs text-white font-bold uppercase tracking-widest text-center">Técnica Perfecta</p>
            </div>
            <div class="flex flex-col items-center justify-center p-4 md:p-6 bg-zinc-900/30 rounded-sm border border-white/5 md:hover:border-brand/30 transition-colors">
              <mat-icon class="text-brand mb-2 md:mb-3 !w-8 !h-8 !text-[32px]">restaurant_menu</mat-icon>
              <p class="text-[10px] md:text-xs text-white font-bold uppercase tracking-widest text-center">Nutrición Guíada</p>
            </div>
            <div class="flex flex-col items-center justify-center p-4 md:p-6 bg-zinc-900/30 rounded-sm border border-white/5 md:hover:border-brand/30 transition-colors">
              <mat-icon class="text-brand mb-2 md:mb-3 !w-8 !h-8 !text-[32px]">groups</mat-icon>
              <p class="text-[10px] md:text-xs text-white font-bold uppercase tracking-widest text-center">Comunidad Fuerte</p>
            </div>
          </div>

        </div>
      </section>

      <!-- Testimonials Section -->
      <section id="testimonios" class="py-16 md:py-32 relative border-t border-white/5">
        <div class="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop" alt="Gym Background" class="w-full h-full object-cover opacity-15 grayscale" referrerpolicy="no-referrer" />
          <div class="absolute inset-0 bg-gradient-to-b from-black via-zinc-950/80 to-black"></div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div class="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <div class="flex items-center justify-center gap-4 mb-4 md:mb-6">
              <mat-icon class="text-brand">military_tech</mat-icon>
              <span class="text-brand font-bold uppercase tracking-widest text-xs md:text-sm">Casos de Éxito</span>
              <mat-icon class="text-brand">military_tech</mat-icon>
            </div>
            <h2 class="font-display text-4xl md:text-7xl text-white uppercase mb-4 md:mb-6">Resultados <span class="text-brand">Reales</span></h2>
            <p class="text-zinc-400 text-base md:text-lg font-light">No vendemos promesas, mostramos resultados. Únete a las personas que ya transformaron su vida con nosotros.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <!-- Testimonial 1 -->
            <div class="bg-zinc-950 border border-white/5 p-4 md:p-8 rounded-sm relative">
              <mat-icon class="text-brand/10 absolute top-3 right-3 md:top-6 md:right-6 !w-8 !h-8 !text-[32px] md:!w-[60px] md:!h-[60px] md:!text-[60px]">format_quote</mat-icon>
              <div class="flex text-brand mb-3 md:mb-6">
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
              </div>
              <p class="text-zinc-300 font-light italic mb-4 md:mb-8 relative z-10 text-xs md:text-base">"Llevaba años intentando bajar de peso sin éxito. Con el entrenamiento personalizado de César, no solo logré mi objetivo, sino que aprendí a disfrutar el proceso. ¡100% recomendado!"</p>
              <div class="flex items-center gap-3 md:gap-4">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" alt="Cliente" class="w-8 h-8 md:w-12 md:h-12 rounded-full object-cover border border-white/10" referrerpolicy="no-referrer" />
                <div>
                  <h4 class="text-white font-bold uppercase tracking-wider text-[10px] md:text-sm">María Gómez</h4>
                  <p class="text-zinc-500 text-[9px] md:text-xs uppercase tracking-widest">-15kg en 6 meses</p>
                </div>
              </div>
            </div>

            <!-- Testimonial 2 -->
            <div class="bg-zinc-950 border border-white/5 p-4 md:p-8 rounded-sm relative">
              <mat-icon class="text-brand/10 absolute top-3 right-3 md:top-6 md:right-6 !w-8 !h-8 !text-[32px] md:!w-[60px] md:!h-[60px] md:!text-[60px]">format_quote</mat-icon>
              <div class="flex text-brand mb-3 md:mb-6">
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
              </div>
              <p class="text-zinc-300 font-light italic mb-4 md:mb-8 relative z-10 text-xs md:text-base">"El ambiente en Cesar Gym es increíble. Las instalaciones son de primera y siempre hay alguien dispuesto a ayudarte a mejorar tu técnica. Es mi segunda casa."</p>
              <div class="flex items-center gap-3 md:gap-4">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" alt="Cliente" class="w-8 h-8 md:w-12 md:h-12 rounded-full object-cover border border-white/10" referrerpolicy="no-referrer" />
                <div>
                  <h4 class="text-white font-bold uppercase tracking-wider text-[10px] md:text-sm">Carlos Ruiz</h4>
                  <p class="text-zinc-500 text-[9px] md:text-xs uppercase tracking-widest">Aumento de masa muscular</p>
                </div>
              </div>
            </div>

            <!-- Testimonial 3 -->
            <div class="bg-zinc-950 border border-white/5 p-4 md:p-8 rounded-sm relative">
              <mat-icon class="text-brand/10 absolute top-3 right-3 md:top-6 md:right-6 !w-8 !h-8 !text-[32px] md:!w-[60px] md:!h-[60px] md:!text-[60px]">format_quote</mat-icon>
              <div class="flex text-brand mb-3 md:mb-6">
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
                <mat-icon class="!w-3 !h-3 !text-[12px] md:!w-5 md:!h-5 md:!text-[20px]">star</mat-icon>
              </div>
              <p class="text-zinc-300 font-light italic mb-4 md:mb-8 relative z-10 text-xs md:text-base">"Las súper clases son otro nivel. Sudas, te diviertes y quemas muchísimas calorías. La energía que transmiten los instructores te hace dar el 110% cada día."</p>
              <div class="flex items-center gap-3 md:gap-4">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop" alt="Cliente" class="w-8 h-8 md:w-12 md:h-12 rounded-full object-cover border border-white/10" referrerpolicy="no-referrer" />
                <div>
                  <h4 class="text-white font-bold uppercase tracking-wider text-[10px] md:text-sm">Ana Martínez</h4>
                  <p class="text-zinc-500 text-[9px] md:text-xs uppercase tracking-widest">Entrenamiento Funcional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pricing Section -->
      <section id="planes" class="py-16 md:py-32 bg-zinc-950 relative border-t border-white/5">
        <div class="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div class="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <div class="flex items-center justify-center gap-4 mb-4 md:mb-6">
              <mat-icon class="text-brand">workspace_premium</mat-icon>
              <span class="text-brand font-bold uppercase tracking-widest text-xs md:text-sm">Membresías</span>
              <mat-icon class="text-brand">workspace_premium</mat-icon>
            </div>
            <h2 class="font-display text-4xl md:text-7xl text-white uppercase mb-4 md:mb-6">Elige tu <span class="text-brand">Plan</span></h2>
            <p class="text-zinc-400 text-base md:text-lg font-light">Opciones flexibles diseñadas para adaptarse a tu estilo de vida y objetivos. Sin letras pequeñas.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto items-center">
            <!-- Plan Basic -->
            <div class="bg-black border border-white/10 p-6 md:p-8 rounded-sm hover:border-white/30 transition-colors">
              <h3 class="text-white font-display text-2xl md:text-3xl uppercase mb-2">Básico</h3>
              <p class="text-zinc-500 text-sm mb-6">Ideal para empezar tu camino.</p>
              <div class="mb-8">
                <span class="text-3xl md:text-4xl font-display text-white">$60.000</span>
                <span class="text-zinc-500 text-sm">/mes</span>
              </div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Acceso área de musculación</li>
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Acceso zona cardio</li>
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Vestidores y duchas</li>
                <li class="flex items-center gap-3 text-zinc-600 font-light"><mat-icon class="text-zinc-700 text-sm" style="height: 20px; width: 20px; font-size: 20px;">cancel</mat-icon> Clases grupales</li>
                <li class="flex items-center gap-3 text-zinc-600 font-light"><mat-icon class="text-zinc-700 text-sm" style="height: 20px; width: 20px; font-size: 20px;">cancel</mat-icon> Asesoría nutricional</li>
              </ul>
              <a href="https://wa.me/573217817027?text=Hola%20C%C3%A9sar%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20interesa%20inscribirme%20en%20el%20Plan%20B%C3%A1sico%20de%20%2460.000.%20%C2%BFMe%20das%20m%C3%A1s%20info%3F" target="_blank" class="w-full border border-white/20 text-white hover:bg-white hover:text-black font-bold py-3 rounded-sm transition-colors uppercase tracking-widest text-sm text-center block">Elegir Plan</a>
            </div>

            <!-- Plan Premium (Highlighted) -->
            <div class="bg-zinc-900 border-2 border-brand p-6 md:p-8 rounded-sm relative transform md:-translate-y-4 shadow-2xl shadow-brand/10">
              <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand text-black font-bold uppercase tracking-widest text-[10px] md:text-xs py-1 px-3 md:px-4 rounded-full whitespace-nowrap">Más Popular</div>
              <h3 class="text-white font-display text-3xl md:text-4xl uppercase mb-2">Premium</h3>
              <p class="text-zinc-400 text-sm mb-6">La experiencia completa Cesar Gym.</p>
              <div class="mb-8">
                <span class="text-4xl md:text-5xl font-display text-brand">$90.000</span>
                <span class="text-zinc-400 text-sm">/mes</span>
              </div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-3 text-white font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Acceso total a instalaciones</li>
                <li class="flex items-center gap-3 text-white font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Todas las clases grupales</li>
                <li class="flex items-center gap-3 text-white font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Evaluación física inicial</li>
                <li class="flex items-center gap-3 text-white font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Rutina personalizada básica</li>
                <li class="flex items-center gap-3 text-zinc-500 font-light"><mat-icon class="text-zinc-600 text-sm" style="height: 20px; width: 20px; font-size: 20px;">cancel</mat-icon> Entrenador personal 1 a 1</li>
              </ul>
              <a href="https://wa.me/573217817027?text=Hola%20C%C3%A9sar%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20interesa%20inscribirme%20en%20el%20Plan%20Premium%20de%20%2490.000.%20%C2%BFMe%20das%20m%C3%A1s%20info%3F" target="_blank" class="w-full bg-brand text-black hover:bg-orange-600 font-bold py-3 rounded-sm transition-colors uppercase tracking-widest text-sm text-center block">Elegir Premium</a>
            </div>

            <!-- Plan VIP -->
            <div class="bg-black border border-white/10 p-6 md:p-8 rounded-sm hover:border-white/30 transition-colors">
              <h3 class="text-white font-display text-2xl md:text-3xl uppercase mb-2">VIP 1 a 1</h3>
              <p class="text-zinc-500 text-sm mb-6">Resultados garantizados con César.</p>
              <div class="mb-8">
                <span class="text-3xl md:text-4xl font-display text-white">$250.000</span>
                <span class="text-zinc-500 text-sm">/mes</span>
              </div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Beneficios Premium incluidos</li>
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Entrenador personal exclusivo</li>
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Plan nutricional a medida</li>
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Seguimiento semanal</li>
                <li class="flex items-center gap-3 text-zinc-300 font-light"><mat-icon class="text-brand text-sm" style="height: 20px; width: 20px; font-size: 20px;">check_circle</mat-icon> Acceso a WhatsApp directo</li>
              </ul>
              <a href="https://wa.me/573217817027?text=Hola%20C%C3%A9sar%2C%20vi%20tu%20p%C3%A1gina%20web%20y%20me%20interesa%20el%20Plan%20VIP%201%20a%201%20de%20%24250.000.%20%C2%BFMe%20das%20m%C3%A1s%20info%3F" target="_blank" class="w-full border border-white/20 text-white hover:bg-white hover:text-black font-bold py-3 rounded-sm transition-colors uppercase tracking-widest text-sm text-center block">Contactar</a>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="py-16 md:py-32 bg-black relative border-t border-white/5">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-10 md:mb-16">
            <h2 class="font-display text-3xl md:text-5xl text-white uppercase mb-4">Preguntas <span class="text-brand">Frecuentes</span></h2>
            <p class="text-zinc-400 text-sm md:text-base font-light">Resolvemos tus dudas para que des el primer paso con confianza.</p>
          </div>

          <div class="space-y-4">
            <!-- FAQ Item 1 -->
            <details class="group bg-zinc-950 border border-white/10 rounded-sm [&_summary::-webkit-details-marker]:hidden">
              <summary class="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white">
                <h2 class="font-bold uppercase tracking-wider text-sm md:text-base">¿Necesito experiencia previa para inscribirme?</h2>
                <span class="relative size-5 shrink-0">
                  <mat-icon class="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity">add</mat-icon>
                  <mat-icon class="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity">remove</mat-icon>
                </span>
              </summary>
              <p class="px-6 pb-6 text-zinc-400 font-light leading-relaxed">
                ¡Para nada! En Cesar Gym recibimos a personas de todos los niveles. Si eres principiante, nuestros instructores te guiarán paso a paso, te enseñarán la técnica correcta y te ayudarán a adaptarte al entrenamiento a tu propio ritmo.
              </p>
            </details>

            <!-- FAQ Item 2 -->
            <details class="group bg-zinc-950 border border-white/10 rounded-sm [&_summary::-webkit-details-marker]:hidden">
              <summary class="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white">
                <h2 class="font-bold uppercase tracking-wider text-sm md:text-base">¿Cómo funciona el entrenamiento personalizado?</h2>
                <span class="relative size-5 shrink-0">
                  <mat-icon class="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity">add</mat-icon>
                  <mat-icon class="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity">remove</mat-icon>
                </span>
              </summary>
              <p class="px-6 pb-6 text-zinc-400 font-light leading-relaxed">
                El entrenamiento personalizado (VIP 1 a 1) incluye una evaluación inicial completa. César diseñará una rutina específica para tu biotipo y objetivos, te acompañará durante toda la sesión corrigiendo posturas y te brindará un plan de alimentación detallado.
              </p>
            </details>

            <!-- FAQ Item 3 -->
            <details class="group bg-zinc-950 border border-white/10 rounded-sm [&_summary::-webkit-details-marker]:hidden">
              <summary class="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white">
                <h2 class="font-bold uppercase tracking-wider text-sm md:text-base">¿Tienen servicio de duchas y lockers?</h2>
                <span class="relative size-5 shrink-0">
                  <mat-icon class="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity">add</mat-icon>
                  <mat-icon class="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity">remove</mat-icon>
                </span>
              </summary>
              <p class="px-6 pb-6 text-zinc-400 font-light leading-relaxed">
                Sí, contamos con vestidores amplios, duchas con agua caliente y lockers de seguridad para que guardes tus pertenencias mientras entrenas. Solo necesitas traer tu propio candado.
              </p>
            </details>

            <!-- FAQ Item 4 -->
            <details class="group bg-zinc-950 border border-white/10 rounded-sm [&_summary::-webkit-details-marker]:hidden">
              <summary class="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white">
                <h2 class="font-bold uppercase tracking-wider text-sm md:text-base">¿Cuáles son los métodos de pago aceptados?</h2>
                <span class="relative size-5 shrink-0">
                  <mat-icon class="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity">add</mat-icon>
                  <mat-icon class="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity">remove</mat-icon>
                </span>
              </summary>
              <p class="px-6 pb-6 text-zinc-400 font-light leading-relaxed">
                Aceptamos efectivo, transferencias bancarias (Bancolombia, Nequi, Daviplata) y todas las tarjetas de crédito y débito directamente en la recepción del gimnasio.
              </p>
            </details>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contacto" class="py-16 md:py-32 bg-zinc-950 relative">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center bg-fixed" referrerpolicy="no-referrer"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 bg-zinc-950/80 backdrop-blur-xl border border-white/10 p-6 md:p-16 rounded-sm">
            
            <!-- Info -->
            <div>
              <h2 class="font-display text-4xl md:text-6xl text-white uppercase mb-6 md:mb-8">Empieza Tu <br><span class="text-brand">Transformación</span></h2>
              <p class="text-zinc-400 text-base md:text-lg font-light mb-8 md:mb-12">Visítanos en nuestras instalaciones o contáctanos para más información sobre planes y entrenamientos personalizados.</p>
              
              <div class="space-y-8">
                <div class="flex items-start gap-6">
                  <div class="w-12 h-12 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center shrink-0">
                    <mat-icon class="text-brand">location_on</mat-icon>
                  </div>
                  <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-2">Ubicación</h4>
                    <p class="text-zinc-400 font-light">Carrera 23 #3-26 Avenida de los Camellos<br>(Frente al ICBF)<br>Armenia, Quindío, Colombia, 630003</p>
                  </div>
                </div>

                <div class="flex items-start gap-6">
                  <div class="w-12 h-12 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center shrink-0">
                    <mat-icon class="text-brand">schedule</mat-icon>
                  </div>
                  <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-2">Horario</h4>
                    <p class="text-zinc-400 font-light">Abierto ahora<br>Consulta nuestros horarios detallados en redes.</p>
                  </div>
                </div>

                <div class="flex items-start gap-6">
                  <div class="w-12 h-12 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center shrink-0">
                    <mat-icon class="text-brand">phone</mat-icon>
                  </div>
                  <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-2">Contacto</h4>
                    <p class="text-zinc-400 font-light">+57 321 7817027</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- CTA Card -->
            <div class="bg-[#25D366]/10 border border-[#25D366]/30 p-6 md:p-12 flex flex-col justify-center text-center rounded-sm relative overflow-hidden">
              <svg class="w-16 h-16 md:w-20 md:h-20 text-[#25D366] mx-auto mb-4 md:mb-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <h3 class="font-display text-3xl md:text-4xl text-white uppercase mb-4">¿Listo para empezar?</h3>
              <p class="text-zinc-400 mb-6 md:mb-8 text-sm md:text-base font-light">Escríbenos directamente por WhatsApp y te asesoraremos con el mejor plan para ti.</p>
              <a href="https://wa.me/573217817027" target="_blank" class="bg-[#25D366] hover:bg-[#20bd5a] text-white font-display text-xl md:text-2xl py-3 md:py-4 px-8 md:px-12 rounded-md transition-all uppercase tracking-widest flex items-center justify-center gap-3 md:gap-4 w-full max-w-md mx-auto shadow-lg shadow-[#25D366]/20">
                Contactar
              </a>
            </div>

          </div>
        </div>
      </section>

      <!-- Floating WhatsApp Button -->
      <a href="https://wa.me/573217817027" target="_blank" class="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-lg shadow-[#25D366]/30 md:hover:scale-110 md:hover:bg-[#20bd5a] md:transition-all flex items-center justify-center group">
        <svg class="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span class="absolute right-full mr-4 bg-zinc-900 text-white text-xs md:text-sm px-2 py-1 md:px-3 rounded-sm opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">¡Escríbenos!</span>
      </a>

      <!-- Footer -->
      <footer class="bg-black py-12 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="flex items-center gap-3">
            <img src="/logo.png" alt="Cesar Gym Logo" class="w-10 h-10 rounded-full border-2 border-brand bg-zinc-950 p-0.5 object-cover" />
            <span class="font-display text-2xl md:text-3xl tracking-wider text-white uppercase mt-1">Cesar <span class="text-brand">Gym</span></span>
          </div>
          
          <p class="text-zinc-500 text-sm font-light text-center md:text-left">
            &copy; {{ currentYear }} Cesar Gym Real Trainer. Todos los derechos reservados.
          </p>

          <div class="flex gap-4">
            <a href="https://facebook.com/CesarGymRealTrainer" target="_blank" class="text-zinc-500 hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://instagram.com/cesargymrealtrainer_" target="_blank" class="text-zinc-500 hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://www.youtube.com/@CesarGym" target="_blank" class="text-zinc-500 hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
      </footer>

    </div>
  `,
  styles: []
})
export class App {
  scrolled = signal(false);
  mobileMenuOpen = signal(false);
  currentYear = new Date().getFullYear();

  onWindowScroll() {
    this.scrolled.set(window.scrollY > 50);
  }

  scrollTo(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

