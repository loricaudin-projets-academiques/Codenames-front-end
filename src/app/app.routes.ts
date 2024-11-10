import { Routes } from '@angular/router';
import { HomeComponent } from "./components/home/home.component";
import { LoginComponent } from './components/login/login.component';
import { CreateGameComponent } from './components/create-game/create-game.component';
import { PlayGameComponent } from './components/play-game/play-game.component';
import {AccountComponent} from "./components/account/account.component";
import {ListGamesComponent} from "./components/list-games/list-games.component";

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
  },
  {
    path:'create-game',
    component: CreateGameComponent
  },
  {
    path:'game/:id',
    component: PlayGameComponent
  },
  {
    path: 'list-games',
    component: ListGamesComponent
  },
  {
    path:'**',
    redirectTo:'/'
  }
];
