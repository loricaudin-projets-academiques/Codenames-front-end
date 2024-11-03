import { Routes } from '@angular/router';
import { HomeComponent } from "./components/home/home.component";
import { StatisticsComponent } from './components/statistics/statistics.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'statistics', component: StatisticsComponent },
];
