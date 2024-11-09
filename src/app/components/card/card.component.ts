import { NgClass } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Card } from '../../models/cardModel';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() selected: boolean = false
  @Input({required:true}) card!: Card
  @Input() disabled: boolean = false 
  @Output() select = new EventEmitter();
  @Output() deselect = new EventEmitter()

  selectCard(){
    if(this.card.type == 'AGENTCARD' && this.disabled == false )
      if(!this.selected){
        this.select.emit()
      } 
      else{
        this.deselect.emit()
      }
  }
}
