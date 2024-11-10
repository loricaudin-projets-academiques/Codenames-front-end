import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {AccountInfoComponent} from "./account-info/account-info.component";
import {AccountComponent} from "./account.component";
import {AccountHistoryComponent} from "./account-history/account-history.component";
import {AccountStatistiqueComponent} from "./account-statistique/account-statistique.component";

const routes: Routes = [
  {
    path: ' ',
    redirectTo: 'info',
  },
  {
    path: 'info',
    component: AccountInfoComponent,
  },
  {
    path:'history',
    component: AccountHistoryComponent,
  },
  {
    path: 'stats',
    component: AccountStatistiqueComponent,
  }
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})

export class AccountRoutesModules {
}
