import { Component } from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {CodenamesApiService} from "../../../services/codenames-api.service";

@Component({
  selector: 'app-account-info',
  standalone: true,
    imports: [
        MatCard,
        MatCardContent,
        MatCardHeader,
        MatCardTitle
    ],
  templateUrl: './account-info.component.html',
  styleUrl: './account-info.component.scss'
})
export class AccountInfoComponent {

  protected currentUsername: string = ' ';

  constructor(private apiService:  CodenamesApiService) {
  }

}
