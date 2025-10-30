import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  <header>
    <h1>Clinica Veterinaria - Agenda</h1>
    <nav>
      <a routerLink="/">Agenda</a> |
      <a routerLink="/pets/new">Registrar Mascota</a>
    </nav>
  </header>
  <router-outlet></router-outlet>
  `
})
export class AppComponent {}
