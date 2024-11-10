import { Association } from "./associationModel"
import { Word } from "./wordModel"

export interface AssociationWithCards extends Association {
    id_association: number
    cards: Word[]
}