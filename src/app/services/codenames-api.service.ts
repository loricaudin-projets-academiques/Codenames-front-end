import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Game } from '../models/game';

@Injectable({
  providedIn: 'root'
})
export class CodenamesApiService {

  private apiUrl = "http://127.0.0.1:8000";
  private listGames: Game[] = [];

  constructor(private http: HttpClient) {
    this.http.get<Game[]>(this.apiUrl + "/statistics").subscribe({
      next: (statistics) => {
        this.listGames = statistics;
      },
      error: (error: Error) => {
        console.log("Erreur de récupération des statistiques : " + error.message);
      }
    })
  }

  getStatistics(): Game[] {
    return this.listGames;
  }

  sendGameStatistics(game: Game): void {
    this.http.post<Game[]>(this.apiUrl + "/statistics/add", game).subscribe({
      error: (error: Error) => {
        console.log("Erreur d'enregistrement de la partie' : " + error.message);
      },
      complete: () => {
        console.log("Partie enregistrée");
      }
    });
  }
}
