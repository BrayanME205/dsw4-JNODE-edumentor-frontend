import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Enlace "Saltar al contenido": es lo primero que alcanza el tabulador.
 * Con <base href="/">, un href="#contenido" normal navegaría a la raíz,
 * por eso movemos el foco a <main id="contenido"> a mano.
 */
@Component({
  selector: 'app-saltar-contenido',
  standalone: true,
  imports: [TranslateModule],
  template: `<a class="em-skip" href="#contenido" (click)="saltar($event)">{{ 'NAV.SALTAR' | translate }}</a>`
})
export class SaltarContenidoComponent {
  saltar(evento: Event): void {
    evento.preventDefault();
    document.getElementById('contenido')?.focus();
  }
}
