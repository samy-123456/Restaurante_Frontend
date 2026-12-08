import { Routes } from '@angular/router';
import { CartaP } from './carta-p/carta-p';
import { Inicio } from './inicio';
import { Pedido } from './pedido/pedido';
import { Login } from './paginas/login/login';
import { authGuard } from './auth.guard';
import { rolGuard } from './rolguard';
import { PlatoForm } from './pages/plato-form/plato-form';
import { SinPermiso } from './paginas/sin-permiso/sin-permiso';

const soloAdmin = {

  canActivate: [authGuard, rolGuard],

  data: { roles: ['Administrador'] }

};



export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP ,canActivate: [authGuard] },
  { path: 'pedido', component: Pedido },
   { path: 'admin/platos', component: PlatoForm,...soloAdmin },
   { path: 'admin', component: PlatoForm,...soloAdmin},
  { path: 'sin-permiso', component: SinPermiso },
  {path:'login', component: Login},


];
