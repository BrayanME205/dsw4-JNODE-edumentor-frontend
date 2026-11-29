# Accesibilidad — EduMentor Hub (REQ-20)

Meta del enunciado: **Lighthouse ≥ 90 en Accesibilidad** en las pantallas principales.
Norma de referencia: WCAG 2.1 nivel AA.

## 1. Cómo medir con Lighthouse

1. Levantar el backend (`mvn spring-boot:run`) y el frontend (`npm start`).
   El puntaje de **Accesibilidad** es el mismo en desarrollo y en producción; solo el de *Performance* cambia,
   y ese no es requisito.
2. Abrir Chrome en **ventana de incógnito** (sin extensiones que alteren el resultado).
3. F12 → pestaña **Lighthouse** → Modo *Navigation* → Dispositivo *Desktop* → Categorías: **Accessibility** y **Best practices**.
4. *Analyze page load*. Repetir con dispositivo *Mobile* en las pantallas marcadas.
5. Guardar cada reporte con *Save as HTML* en `docs/lighthouse/` con el nombre `NN-pantalla-dispositivo.html`
   (ej. `01-landing-desktop.html`) y anotar el puntaje en la tabla de abajo.

Para pantallas con sesión iniciada: iniciar sesión primero en la misma pestaña y luego ejecutar Lighthouse
(usuarios semilla con contraseña `Test1234!`, ver README del backend).

## 2. Resultados

| # | Pantalla | Ruta | Rol | Desktop | Mobile |
|---|----------|------|-----|---------|--------|
| 01 | Landing | `/` | público | | |
| 02 | Iniciar sesión | `/login` | público | | |
| 03 | Crear cuenta | `/registro` | público | | |
| 04 | Catálogo de materias | `/materias` | público | | — |
| 05 | Tutores | `/tutores` | público | | — |
| 06 | Perfil del tutor | `/tutores/:id` | público | | — |
| 07 | Inicio estudiante | `/app/estudiante` | ESTUDIANTE | | |
| 08 | Reservar tutoría | `/app/reservar` | ESTUDIANTE | | |
| 09 | Detalle de tutoría | `/app/tutorias/:id` | ESTUDIANTE | | — |
| 10 | Mi disponibilidad | `/app/disponibilidad` | TUTOR | | — |
| 11 | Administrar materias | `/app/materias` | COORDINADOR | | — |
| 12 | Supervisión | `/app/supervision` | COORDINADOR | | — |

Si algún puntaje queda por debajo de 90, el reporte dice exactamente qué elemento falla
(sección *Failed audits*); se corrige y se vuelve a medir.

## 3. Qué se implementó (y dónde verlo)

| Criterio | Implementación | Archivo |
|----------|----------------|---------|
| Idioma de la página (3.1.1) | `<html lang>` cambia con el idioma elegido | `core/services/idioma.service.ts` |
| Título de cada pantalla (2.4.2) | Título traducido por ruta | `core/config/traducciones.ts`, `app.routes.ts` |
| Saltar bloques (2.4.1) | Enlace "Saltar al contenido" como primer elemento | `shared/components/saltar-contenido` |
| Foco al navegar (2.4.3) | En cada cambio de ruta el foco pasa al `<main>` | `app.component.ts` |
| Foco visible (2.4.7) | Anillo de 3 px en `:focus-visible` en toda la app | `styles/base.css` |
| Contraste (1.4.3) | Paleta verificada AA; el magenta claro solo es decoración; vidrio con 74 % de blanco | `styles/tokens.css` |
| Etiquetas de formulario (1.3.1, 3.3.2) | Todo `input` tiene `<label for>`; ayudas y errores con `aria-describedby` | formularios de login, registro, reserva, etc. |
| Errores identificados (3.3.1) | `aria-invalid` + mensaje en una región `aria-live="polite"` | ídem |
| Estado sin depender del color (1.4.1) | Las etiquetas de estado siempre llevan texto; el horario tiene leyenda y texto oculto por celda | `estado-badge`, `horario-semanal` |
| Tablas (1.3.1) | `<caption>`, `<th scope>` en horario, materias y supervisión | `horario-semanal`, `materias-admin`, `supervision` |
| Botones de alternancia | Filtros y selector de idioma con `aria-pressed` | `explorar-*`, `selector-idioma` |
| Calificación con teclado (2.1.1) | Las estrellas son radios nativos (flechas para elegir) dentro de `fieldset/legend` | `evaluacion-sesion` |
| Diálogos | `<dialog>` nativo con `showModal()`: atrapa el foco y cierra con Esc | `confirmar-dialogo` |
| Avisos (4.1.3) | Toasts en región `role="status"` | `avisos` |
| Carga (4.1.3) | Esqueletos con `aria-busy` y botones con `aria-busy` al enviar | `cargando` |
| Imágenes decorativas (1.1.1) | `alt=""` en ilustraciones; los avatares son `aria-hidden` y el nombre está en texto | `estado-vacio`, `avatar` |
| Enlaces externos | Los recursos avisan "(se abre en otra pestaña)" y usan `rel="noopener"` | `recursos-sesion` |
| Movimiento (2.3.3) | Animaciones desactivadas con `prefers-reduced-motion` | `styles/base.css` |
| Objetivos táctiles (2.5.5) | Botones y opciones de al menos 44 px de alto | `styles/components.css` |
| Zoom (1.4.4, 1.4.10) | Unidades `rem`, layouts con `flex-wrap`/`grid auto-fit`; tablas anchas con scroll propio | general |

## 4. Pruebas manuales (complementan a Lighthouse)

Lighthouse solo detecta cerca de un tercio de los problemas. Antes de la defensa:

- [ ] **Solo teclado**: reservar una tutoría completa (Tab, Shift+Tab, Enter, Espacio, flechas en las estrellas). Nunca se pierde el foco.
- [ ] **Diálogo**: al cancelar una tutoría, el foco queda dentro del diálogo y `Esc` lo cierra.
- [ ] **Zoom 200 %** (Ctrl +): ninguna pantalla pierde contenido ni obliga a scroll horizontal (salvo las tablas, que tienen el suyo).
- [ ] **Lector de pantalla** (NVDA en Windows o VoiceOver en macOS): en el horario se escucha "Elegir lunes a las 14:00"; al enviar un formulario con errores se anuncia el error.
- [ ] **Cambiar a EN**: `document.documentElement.lang` pasa a `en` (verlo en DevTools → Elements).
- [ ] **Modo reducido de movimiento** (DevTools → Rendering → *Emulate prefers-reduced-motion*).

## 5. Puntos para la defensa

- Por qué el estado de la tutoría nunca se comunica solo con color (criterio 1.4.1).
- Por qué la calificación usa radios nativos y no `<span>` clicables: teclado y lector "gratis".
- Por qué en una SPA hay que mover el foco al cambiar de ruta.
- Cómo se verificó el contraste del vidrio (blanco al 74 % detrás del texto).
