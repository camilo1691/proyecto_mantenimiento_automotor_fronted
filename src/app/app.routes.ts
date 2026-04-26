import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'vehiculos/registrar',
    loadComponent: () =>
      import('./features/vehiculo/components/registrar-vehiculo/registrar-vehiculo')
        .then(m => m.RegistrarVehiculo)
  },
  {
    path: '',
    redirectTo: 'vehiculos/registrar',
    pathMatch: 'full'
  }
];