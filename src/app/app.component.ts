import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';

import { AvisosComponent } from './shared/components/avisos/avisos.component';

/** Raíz: solo el router y la zona de avisos. Cada layout pinta su propia estructura. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AvisosComponent],
  template: `<router-outlet /><app-avisos />`
})
export class AppComponent {
  constructor() {
    // Accesibilidad: en una SPA el lector de pantalla no se entera de que cambió la página.
    // Al navegar (menos la primera carga) llevamos el foco al <main>, igual que una página nueva.
    inject(Router)
      .events.pipe(
        filter((evento) => evento instanceof NavigationEnd),
        skip(1)
      )
      .subscribe(() => setTimeout(() => document.getElementById('contenido')?.focus({ preventScroll: true })));
  }
}
