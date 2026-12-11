import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from './services/auth';
import { Carrito } from './services/carrito';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink,CurrencyPipe],
  template: `
  
    <h1>Restaurante ITQ</h1>
    <a class="resumen" routerLink="/pedido">
  Tu pedido: {{ carrito.cantidad() }} platos · {{ carrito.total() | currency }}
</a>

@if (Auth.usuario(); as u) {
  <p>Hola, {{ u.nombre }} · <b>{{ u.rol }}</b></p>
} @else {
  <p>Bienvenido. El personal inicia sesión para administrar.</p>
}

<nav>
  <button type="button" routerLink="/carta">Ver carta</button>
  <button type="button" routerLink="/pedido">Ver pedido</button>

  @if (Auth.tieneRol('Administrador')) {
    <button type="button" routerLink="/admin/platos">Administrar platos</button>
  }

  @if (Auth.usuario()) {
    <button type="button" (click)="Auth.salir()">Cerrar sesión</button>
  } @else {
    <button type="button" routerLink="/login">Iniciar sesión</button>
  }
</nav>
  `,
})
export class Inicio {
  Auth = inject(Auth);
  carrito = inject(Carrito)
  cerrarSesion() {
    this.Auth.salir();
  }


}
