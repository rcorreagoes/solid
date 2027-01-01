import { Routes } from '@angular/router';
import { messageProviders } from './d-dependency-inversion/message.providers';
import { discountProviders } from './o-open-closed/discount.providers';

export const routes: Routes = [
  {
    path: 'srp',
    loadComponent: () =>
      import('./s-single-responsability/s-single-responsability').then(
        (m) => m.SSingleResponsability
      ),
  },
  {
    path: 'ocp',
    providers: discountProviders,
    loadComponent: () =>
      import('./o-open-closed/o-open-closed').then((m) => m.OOpenClosed),
  },
  {
    path: 'lsp',
    loadComponent: () =>
      import('./l-liskov-substitution/l-liskov-substitution').then(
        (m) => m.LLiskovSubstitution
      ),
  },
  {
    path: 'isp',
    loadComponent: () =>
      import('./i-interface-segregation/i-interface-segregation').then(
        (m) => m.IInterfaceSegregation
      ),
  },
  {
    path: 'dip',
    providers: messageProviders,
    loadComponent: () =>
      import('./d-dependency-inversion/d-dependency-inversion').then(
        (m) => m.DDependencyInversion
      ),
  },
  {
    path: '',
    redirectTo: 'srp',
    pathMatch: 'full',
  },
];
