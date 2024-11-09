import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AccountComponent} from "./account.component";
import {AccountRoutesModules} from "./account.routes";
import {AccountInfoComponent} from "./account-info/account-info.component";



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AccountComponent,
    AccountRoutesModules,
    AccountInfoComponent
  ]
})
export class AccountModule { }
