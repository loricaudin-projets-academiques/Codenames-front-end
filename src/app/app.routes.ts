import { Routes } from '@angular/router';
import {HomeComponent} from "./components/home/home.component";
import { LoginComponent } from './components/login/login.component';
import {AccountComponent} from "./components/account/account.component";


export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'account',
    component: AccountComponent,
    loadChildren: () => import('./components/account/account.module').then(m => m.AccountModule)
  }
];
