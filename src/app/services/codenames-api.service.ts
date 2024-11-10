import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { LoginResponseModel } from '../models/LoginResponseModel';
import { Observable} from "rxjs";
import {User} from "../models/user.type.interface";
import { GameModel } from '../models/gameModel';
import { GameModelReduced } from '../models/gameModelReduced';
import { AssociationWithCards } from '../models/associationWithCardsModel';
import { Card } from '../models/cardModel';
import { Association } from '../models/associationModel';
import { AssociationResponse } from '../models/associationrResponseModel';
import { Statistics } from '../models/statistics';

@Injectable({
  providedIn: 'root'
})
export class CodenamesApiService {
  apiUrl = "http://127.0.0.1:8000";
  connected = false;

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {
  }

  register(username: string, password: string): Promise<{ success: boolean; message: string }> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    const body = {
      username: username,
      password: password
    };

    return new Promise((resolve) => {
      this.http.post(`${this.apiUrl}/register/`, body, { headers }).subscribe({
        next: () => resolve({ success: true, message: 'Succès' }),
        error: (error) => resolve({ success: false, message: error.error.detail || 'Erreur inconnue' })
      });
    });
  }

  login(username: string, password: string): Promise<{ success: boolean; message: string }> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const body = new HttpParams()
      .set('username', username)
      .set('password', password);

    return new Promise((resolve) => {
      this.http.post<LoginResponseModel>(`${this.apiUrl}/token`, body, { headers }).subscribe({
        next: (token) => {
          window.localStorage.setItem('bearer', token.access_token);
          this.connected = true;
          resolve({ success: true, message: 'Connexion réussie' });
        },
        error: (error) => {
          const message = error.error?.detail || 'Erreur de connexion';
          resolve({ success: false, message });
        }
      });
    });
  }

  disconnect() {
    window.localStorage.removeItem("bearer");
    this.connected = false;
  }

  getCurrentUser(): Observable<User> {
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return this.http.get<User>(this.apiUrl + '/users/me/', { headers });
  }

  getGameModel(): Promise<{ success: boolean; message: string, game_model: GameModel }>{
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    })

    return new Promise((resolve) => {
      this.http.get<GameModel>(`${this.apiUrl}/new_model?title=test`, { headers })
      .subscribe({
        next: (game_model) => resolve({success: true, message: 'ok', game_model: game_model}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  getGameModelReduced(id_gamemodel: number): Promise<{ success: boolean; message: string, game_model: GameModelReduced }>{
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    })

    return new Promise((resolve) => {
      this.http.get<GameModelReduced>(`${this.apiUrl}/gamemodel?id_gamemodel=${id_gamemodel}`, { headers })
      .subscribe({
        next: (game_model) => resolve({success: true, message: 'ok', game_model: game_model}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  getCard(id_gamemodel: number, word: string): Promise<{success: boolean; message: string, card: Card}>{
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    })

    return new Promise((resolve) => {
      this.http.get<Card>(`${this.apiUrl}/card/${id_gamemodel}/${word}`, { headers })
      .subscribe({
        next: (card) => resolve({success: true, message: 'ok', card: card}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  getAssociations(id_gamemodel: number): Promise<{success: boolean; message: string, associations: Array<Association>}>{
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    })

    return new Promise((resolve) => {
      this.http.get<Array<Association>>(`${this.apiUrl}/${id_gamemodel}/associations`, { headers })
      .subscribe({
        next: (associations) => resolve({success: true, message: 'ok', associations: associations}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  getConnexion(): Promise<{connected: boolean, username:string|null}> {
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    })

    return new Promise((resolve) => {
      this.http.get<{username: string}>(`${this.apiUrl}/users/me`, {headers})
      .subscribe({
        next: (user) => {this.connected = true; resolve({connected: true, username: user.username})},
        error: () => {this.connected = false; resolve({connected: false, username: null})}
      })
    })
  }

  getResumeAssociations(id_gamemodel: number): Promise<{success: boolean, associations: AssociationWithCards[]}> {
    return new Promise((resolve) => {
      this.http.get<AssociationWithCards[]>(`${this.apiUrl}/${id_gamemodel}/resume_associations`)
      .subscribe({
        next: associations => resolve({success: true, associations}),
        error: () => resolve({success: false, associations: []})
      })
    })
  }

  postAssociation(key_word: string, cards: Card[], id_gamemodel: number): Promise<{ success: boolean; message: string, id_association: number }>{
    const association = {
      association: {
        id_gamemodel,
        key_word
      },
      cards
    }
    return new Promise((resolve) => {
      this.http.post<AssociationResponse>(`${this.apiUrl}/association`, association)
      .subscribe({
        next: (association) => resolve({success: true, message: 'ok', id_association: association.id_association}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  deleteAssociation(id_association: number): Promise<{ success: boolean; message: string}>{
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    })
    return new Promise((resolve) => {
      this.http.delete<AssociationResponse>(`${this.apiUrl}/association?id_association=${id_association}`, {headers})
      .subscribe({
        next: () => resolve({success: true, message: 'ok'}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  fishedGameModel(id_gamemodel: number, title: string): Promise<{ success: boolean; message: string}>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return new Promise((resolve) => {
      this.http.put(`${this.apiUrl}/finished_gamemodel?id_gamemodel=${id_gamemodel}&title=${title}`, {headers})
      .subscribe({
        next: () => resolve({success: true, message: 'ok'}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  deleteGameModel(id_gamemodel: number): Promise<{ success: boolean; message: string}>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return new Promise((resolve) => {
      this.http.delete<GameModel>(`${this.apiUrl}/gamemodel?id_gamemodel=${id_gamemodel}`, {headers})
      .subscribe({
        next: () => resolve({success: true, message: 'ok'}),
        error: (error) => console.log('http error: ', error)
      });
    })
  }

  getStatistics(): Observable<Statistics> {
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return this.http.get<Statistics>(this.apiUrl + "/statistics", { headers });
  }

  postFinishedGame(id_gamemodel: number, rounds: number, won: boolean): Promise<{success: boolean}> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return new Promise((resolve) => {
      this.http.post(`${this.apiUrl}/game?id_gamemodel=${id_gamemodel}&rounds=${rounds}&won=${won}`, null, {headers})
      .subscribe({
        next: () => resolve({success: true}),
        error: () => resolve({success: false})
      })
    })
  }

  getGames(): Promise<{success: boolean, games: GameModelReduced[]}> {
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return new Promise((resolve) => {
      this.http.get<GameModelReduced[]>(`${this.apiUrl}/games`, { headers })
      .subscribe({
        next: (games) => resolve({success: true, games}),
        error: () => resolve({success: false, games: []})
      })
    })
  }


  getHistory(): Promise<{success: boolean, history: GameModelReduced[]}> {
    const headers = new HttpHeaders({
      'accept': 'application/json',
      'Authorization': `Bearer ${window.localStorage.getItem("bearer")}`
    });

    return new Promise((resolve) => {
      this.http.get<GameModelReduced[]>(`${this.apiUrl}/history`, { headers })
      .subscribe({
        next: (history) => resolve({success: true, history}),
        error: () => resolve({success: false, history: []})
      })
    })
  }
}
