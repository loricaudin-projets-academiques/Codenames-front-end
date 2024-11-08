import { Component } from '@angular/core';
import { Card } from '../../models/cardModel';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CodenamesApiService } from '../../services/codenames-api.service';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-create-game',
  standalone: true,
  imports: [FormsModule, NgClass, CardComponent],
  templateUrl: './create-game.component.html',
  styleUrl: './create-game.component.scss'
})
export class CreateGameComponent {
  title: string=''
  listCards : Array<Card> = []
  listCardsSelected: Array<Card> =[]
  apiUrl ='a completer/:endpoint'
  error: string | null = null;
  key_word: string = ''

  constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient, private apiService: CodenamesApiService){}
  
  async ngOnInit() {
    this.error = null;
    const response = await this.apiService.getGameModel()
    if(response.success) {
      this.listCards = response.game_model.cards
      this.title = response.game_model.title
      return;
    } else {
      this.error = response.message
    }
  }

  onSelectCard(card: Card){
    this.listCardsSelected.push(card)
  }

  onDeSelectCard(card: Card){
    const index = this.listCardsSelected.indexOf(card)
    this.listCardsSelected.splice(index, 1)
  }

  async onAddAssociation(){

  }
}
