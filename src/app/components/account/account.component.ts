import { Component } from '@angular/core';
import {MatDrawer, MatDrawerContainer, MatSidenavModule} from "@angular/material/sidenav";
import {MatListItem, MatNavList} from "@angular/material/list";
import {MatLine} from "@angular/material/core";
import {RouterLink, RouterLinkActive, RouterOutlet} from "@angular/router";
import {MatDivider} from "@angular/material/divider";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {list} from "postcss";
import {Router} from "@angular/router";
import {AccountInfoComponent} from "./account-info/account-info.component";
import {AccountHistoryComponent} from "./account-history/account-history.component";

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [
    MatSidenavModule,
    MatDrawerContainer,
    MatDrawer,
    MatNavList,
    MatListItem,
    MatLine,
    RouterLink,
    RouterLinkActive,
    MatDivider,
    MatCard,
    MatCardTitle,
    MatCardHeader,
    MatCardContent,
    RouterOutlet,
    AccountInfoComponent,
    AccountHistoryComponent
  ],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss'
})
export class AccountComponent {
  protected listLink = [
    {
      title: 'Info',
      path: '/account/info',
    },
    {
      title: 'Historique',
      path: '/account/history',
    },
    {
      title: 'Statistiques',
      path: '/account/stats',
    }
  ]

  constructor(private router: Router) {
  }


  verifyActive(path: string): boolean {
    return this.router.url === path;
  }
}
