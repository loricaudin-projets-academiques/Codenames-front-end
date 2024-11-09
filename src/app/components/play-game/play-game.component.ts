import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CodenamesApiService } from '../../services/codenames-api.service';
import { Card } from '../../models/cardModel';
import { Word } from '../../models/wordModel';
import { CardComponent } from '../card/card.component';
import { Association } from '../../models/associationModel';

@Component({
  selector: 'app-play-game',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './play-game.component.html',
  styleUrl: './play-game.component.scss'
})
export class PlayGameComponent {
  title: string=''
  listCards : Array<Word|Card> = []
  nb_rounds: number = 0
  error: string | null = null;
  key_word: string = ''
  id_gamemodel: number = -1
  listAssociations: Array<Association> = []
  currentAssociationIndex: number = 0
  
  constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient, private apiService: CodenamesApiService){}
  
  async ngOnInit() {
    this.error = null;
    const responseGameModel = await this.apiService.getGameModelReduced(this.route.snapshot.params['id'])
    if(responseGameModel.success) {
      this.listCards = responseGameModel.game_model.cards
      this.title = responseGameModel.game_model.title
      this.id_gamemodel = responseGameModel.game_model.id_gamemodel
    } else {
      this.error = responseGameModel.message
    }
    const responseAssociations = await this.apiService.getAssociations(this.id_gamemodel);
    if(responseAssociations.success) {
      this.listAssociations = responseAssociations.associations
    } else {
      this.error = responseAssociations.message
    }
  }

  async onClickCard(clickedCard: Word) {
    const completeCard = await this.apiService.getCard(this.id_gamemodel, clickedCard.word);
    const index = this.listCards.findIndex(card => card.word===clickedCard.word)
    this.listCards[index] = completeCard.card;
  }

}
