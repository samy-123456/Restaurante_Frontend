import { CurrencyPipe } from '@angular/common';
import { Component,inject,signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { Carrito } from '../services/carrito';

@Component({
  selector: 'app-carta-p',
  imports: [RouterLink,CurrencyPipe],
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);

  carrito = inject(Carrito);
  platos = toSignal(this.api.listar(),

    { initialValue: [] });

 }
