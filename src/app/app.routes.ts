import { Routes } from '@angular/router';
import { PacientesComponent } from './component/pacientes/pacientes.component';
import { LandingPageComponent } from './component/landing-page/landing-page.component';

export const routes: Routes = [
      { path: '', component: LandingPageComponent },
      { path: 'pacientes', component: PacientesComponent }
];
