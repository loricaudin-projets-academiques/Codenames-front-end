import { Routes } from '@angular/router';
import { HomeComponent } from "./components/home/home.component";
import { LoginComponent } from './components/login/login.component';
import { CreateGameComponent } from './components/create-game/create-game.component';
import { PlayGameComponent } from './components/play-game/play-game.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path:'create-game', component: CreateGameComponent },
  { path:'game/:id', component: PlayGameComponent },
  { path:'**', redirectTo:'/' }
];
