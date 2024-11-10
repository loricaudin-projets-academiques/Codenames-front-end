import { NgClass } from '@angular/common';
import { Component, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { Card } from '../../models/cardModel';
import { Word } from '../../models/wordModel';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() selected: boolean = false
  @Input({required:true}) card!: Card | Word
  @Input() disabled: boolean = false
  @Output() select = new EventEmitter();
  @Output() deselect = new EventEmitter()

  selectCard(){
    if(!this.disabled) {
      if((this.card as any).type && (this.card as any).type == 'AGENTCARD') {
        //this.selected = !this.selected
        if(!this.selected){
          this.select.emit()
        } 
        else{
          this.deselect.emit()
        }
      } else if (!(this.card as any).type) {
        this.select.emit()
        this.disabled = true;
      }
    }
  }

  isCardType(type: string): boolean {
    return 'type' in this.card && this.card.type === type;
  }
}
