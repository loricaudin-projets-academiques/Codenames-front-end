import { Card } from "./cardModel"

export interface GameModel {
    id_gamemodel: number
    title: string
    creation_date: Date
    username: string
    cards: Card[]
}