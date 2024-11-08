import { Card } from "./cardModel"

export interface GameModel {
    id_game_model: number
    title: string
    creation_date: Date
    username: string
    cards: Card[]
}