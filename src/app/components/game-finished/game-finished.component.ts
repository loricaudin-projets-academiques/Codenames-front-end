import { Component, Input } from '@angular/core';
import { CodenamesApiService } from '../../services/codenames-api.service';
import { Router } from '@angular/router';
import { AssociationWithCards } from '../../models/associationWithCardsModel';
import { JsonPipe } from '@angular/common';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-game-finished',
  standalone: true,
  imports: [JsonPipe, MatButton],
  templateUrl: './game-finished.component.html',
  styleUrl: './game-finished.component.scss'
})
export class GameFinishedComponent {
  @Input({required: true}) id_gamemodel!: number;
  @Input({required: true}) won!: boolean;

  displayCorrection = this.won;
  associationsCorrection: AssociationWithCards[] = []

  constructor(private router: Router, private apiService: CodenamesApiService){}

  async ngOnInit() {
    this.associationsCorrection = (await this.apiService.getResumeAssociations(this.id_gamemodel)).associations
  }

  toggleDisplayCorrection() {
    this.displayCorrection = !this.displayCorrection
  }

  goHome() {
    this.router.navigateByUrl("/");
  }
}
