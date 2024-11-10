import { Component } from '@angular/core';
import {CodenamesApiService} from "../../services/codenames-api.service";
import {MatActionList, MatListItem, MatListSubheaderCssMatStyler} from "@angular/material/list";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {MatDivider} from "@angular/material/divider";
import {MatButton} from "@angular/material/button";
import {RouterLink} from "@angular/router";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {TitleCasePipe} from "@angular/common";

@Component({
  selector: 'app-list-games',
  standalone: true,
  imports: [
    MatActionList,
    MatProgressSpinner,
    MatListItem,
    MatDivider,
    MatButton,
    RouterLink,
    MatListSubheaderCssMatStyler,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    TitleCasePipe
  ],
  templateUrl: './list-games.component.html',
  styleUrl: './list-games.component.scss'
})
export class ListGamesComponent {

  listGames: any[] | undefined = undefined;

  constructor(private apiService: CodenamesApiService) {
  }

  ngOnInit() {
    this.getGames();
  }

  getGames() {
    this.apiService.getGames().then((response) => {

      console.log(response);

      this.listGames = response.games.filter(game => game.title !== null);
    });
  }

}
