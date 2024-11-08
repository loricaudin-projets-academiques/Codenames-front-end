import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginResponseModel } from '../models/LoginResponseModel';
import {Observable} from "rxjs";
import {User} from "../models/user.type.interface";
import { GameModel } from '../models/gameModel';

@Injectable({
  providedIn: 'root'
})
export class CodenamesApiService {
  apiUrl = "http://127.0.0.1:8000"

  constructor(private http: HttpClient) {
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
          resolve({ success: true, message: 'Connexion réussie' });
        },
        error: (error) => {
          const message = error.error?.detail || 'Erreur de connexion';
          resolve({ success: false, message });
        }
      });
    });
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
  

}
