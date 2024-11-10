import { CardTypeEnum } from './cardTypeEnum'

export interface Card{
    word: string
    type: CardTypeEnum
    gamemodel: number
}