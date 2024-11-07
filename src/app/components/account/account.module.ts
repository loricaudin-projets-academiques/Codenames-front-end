import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AccountComponent} from "./account.component";
import {AccountRoutesModules} from "./account.routes";



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AccountComponent,
    AccountRoutesModules,
  ]
})
export class AccountModule { }
