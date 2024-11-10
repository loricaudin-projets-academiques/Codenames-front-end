import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatButton} from "@angular/material/button";
import { RouterModule, Router } from '@angular/router';
import { CodenamesApiService } from '../../services/codenames-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatButton,
    RouterModule,
    FormsModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  connected = false;
  username: string | null = null

  constructor(private router: Router, private apiService: CodenamesApiService){}
  
  async ngOnInit() {
    const connexion = await this.apiService.getConnexion();
    this.connected = connexion.connected
    this.username = connexion.username
    console.log(connexion)
  }
}
