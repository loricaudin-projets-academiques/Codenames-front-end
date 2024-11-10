import { Component } from '@angular/core';
import { Game } from '../../models/game';
import { CodenamesApiService } from '../../services/codenames-api.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss'
})
export class StatisticsComponent {
  listGames: Game[] = [];

  constructor(codenamesApiService: CodenamesApiService) {
    this.listGames = codenamesApiService.getStatistics();
  }
}
