import { Component } from '@angular/core';
import {MatToolbar} from "@angular/material/toolbar";
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";
import {CodenamesApiService} from "../../services/codenames-api.service";
import {TitleCasePipe} from "@angular/common";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [
    MatToolbar,
    MatIcon,
    MatIconButton,
    TitleCasePipe,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    RouterLink
  ],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent {

  protected currentUsername: string = ' ';

  constructor(private apiService: CodenamesApiService) { }

  ngOnInit() {
    // this.getCurrentUser();
  }


  // TODO: fix window not defined when getCurrentUser() is called
  // getCurrentUser() {
  //   this.apiService.getCurrentUser().subscribe((response: any) => {
  //     this.currentUsername = response.username;
  //   })
  // }

}
