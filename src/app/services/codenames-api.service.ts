import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CodenamesApiService {

  private apiUrl = "http://127.0.0.1:8000"

  constructor(private http: HttpClient) {
  }



}
