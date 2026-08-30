import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { CruisesComponent } from './cruises/cruises.component';
import { SafarisComponent } from './safaris/safaris.component';
import { VariousComponent } from './various/various.component';
import { SubmarineComponent } from './submarine/submarine.component';
import { PaymentComponent } from './payment/payment.component';
import { CruiseDetailsComponent } from './cruise-details/cruise-details.component';
import { SubmarineDetailsComponent } from './submarine-details/submarine-details.component';
import { SafarisDetailsComponent } from './safaris-details/safaris-details.component';
import { VariousToursDetailsComponent } from './various-tours-details/various-tours-details.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'about',
    component: AboutComponent,
  },
  {
    path: 'cruises',
    component: CruisesComponent,
  },
  {
    path: 'safaris',
    component: SafarisComponent,
  },
  {
    path: 'various',
    component: VariousComponent,
  },
  {
    path: 'Submarine',
    component: SubmarineComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'cruise-details/:id',
    component: CruiseDetailsComponent,
  },
  {
    path: 'submarine-details/:id',
    component: SubmarineDetailsComponent,
  },
  {
    path: 'safaris-details/:id',
    component: SafarisDetailsComponent,
  },
  {
    path: 'various-details/:id',
    component: VariousToursDetailsComponent,
  },
  {
    path: 'payment',
    component: PaymentComponent,
    canActivate: [authGuard],
  },
];
