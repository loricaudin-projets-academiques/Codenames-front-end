import { Word } from "./wordModel"

export interface GameModelReduced {
    id_gamemodel: number
    title: string
    creation_date: Date
    username: string
    cards: Word[]
}