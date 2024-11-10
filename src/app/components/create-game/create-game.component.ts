import { Component } from '@angular/core';
import { Card } from '../../models/cardModel';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CodenamesApiService } from '../../services/codenames-api.service';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { CardComponent } from '../card/card.component';
import { Association } from '../../models/associationModel';
import { AssociationResponse } from '../../models/associationrResponseModel';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-create-game',
  standalone: true,
  imports: [MatButton, FormsModule, NgClass, CardComponent],
  templateUrl: './create-game.component.html',
  styleUrl: './create-game.component.scss'
})
export class CreateGameComponent {
  title: string=''
  listCards : Array<Card> = []
  listCardsSelected: Array<Card> = []
  listCardAssociate: Array<Card> = []
  listAssociation: Array<AssociationResponse>= []
  apiUrl ='a completer/:endpoint'
  error: string | null = null;
  key_word: string = ''
  id_gamemodel: number =-1
  ajoutPartie: boolean = false
  erreur:string=''
  errorFinish:string=''

  constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient, private apiService: CodenamesApiService){}
  
  async ngOnInit() {
    this.error = null;
    const response = await this.apiService.getGameModel()
    if(response.success) {
      this.listCards = response.game_model.cards
      this.title = response.game_model.title
      this.id_gamemodel = response.game_model.id_gamemodel
      return;
    } else {
      this.error = response.message
    }
  }

  onSelectCard(card: Card){
    this.listCardsSelected.push(card)
    console.log(this.listCardsSelected.includes(card))
  }

  onDeSelectCard(card: Card){
    const index = this.listCardsSelected.indexOf(card)
    this.listCardsSelected.splice(index, 1)
  }

  async onAddAssociation(){
    if(this.listCardsSelected.length != 0 && this.key_word != ''){
      this.erreur =''
      const response = await this.apiService.postAssociation(this.key_word, this.listCardsSelected, this.id_gamemodel)
      if(response.success){
        const association: AssociationResponse ={
          id_association: response.id_association,
          key_word: this.key_word
        }
        this.listAssociation.push(association)
        for(let i of this.listCardsSelected){
          this.listCardAssociate.push(i)
        }
        this.key_word=''
        this.listCardsSelected = []
        if(this.listCardAssociate.length == this.listCards.filter(card =>(card.type == "AGENTCARD")).length){
          this.ajoutPartie = true
        }
      }
      else{
        this.error = response.message
      }   
    }
    else{
      this.erreur = 'Assurer vous d\'avoir selectioné des cartes et donné un mot clé '
    } 
  }

  async onDeleteAssociations(){
    console.log(this.listAssociation)
    for(let association of this.listAssociation ){
      let response = await this.apiService.deleteAssociation(association.id_association)
      if(response.success){
        const idx = this.listAssociation.indexOf(association) 
        this.listAssociation.splice(idx)
      }
    }
    this.listCardAssociate=[]
    this.listCardsSelected=[]
    this.ajoutPartie = false
  }

  async finishedCreateGame(){
    if(this.title != null){
      let response = await this.apiService.fishedGameModel(this.id_gamemodel, this.title)
      if(response.success){
        this.router.navigate([''])
      }
    }
    else{
      this.errorFinish = "Veuillez renseignez le titre avant de valider"
    }
  }

  async exitCreateGame(){
    let response = await this.apiService.deleteGameModel(this.id_gamemodel)
    if(response.success){
      this.router.navigate([''])
    }
  }
}
