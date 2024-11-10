import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {CodenamesApiService} from "../../../services/codenames-api.service";
import {isPlatformBrowser, TitleCasePipe} from "@angular/common";

@Component({
  selector: 'app-account-info',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    TitleCasePipe
  ],
  templateUrl: './account-info.component.html',
  styleUrl: './account-info.component.scss'
})
export class AccountInfoComponent {

  protected currentUsername: string = ' ';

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
}
