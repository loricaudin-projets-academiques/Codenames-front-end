import { Component, AfterViewInit, Inject, PLATFORM_ID, Input } from '@angular/core';
import {MatToolbar} from "@angular/material/toolbar";
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";
import {CodenamesApiService} from "../../services/codenames-api.service";
import {TitleCasePipe, isPlatformBrowser} from "@angular/common";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {Router, RouterLink} from "@angular/router";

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
export class ToolbarComponent implements AfterViewInit {

  protected currentUsername: string = ' ';
  connected = false

  constructor(
    private apiService: CodenamesApiService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit() {
    if(isPlatformBrowser(this.platformId)) {
      this.getCurrentUser();
    }
  }

  getCurrentUser() {
    this.apiService.getCurrentUser().subscribe((response: any) => {
      this.currentUsername = response.username;
    })
  }

  disconnect() {
    this.apiService.disconnect();
  }

  get isConnected(): boolean {
    return this.apiService.connected;
  }
}
