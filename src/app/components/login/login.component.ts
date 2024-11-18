import { Component } from '@angular/core';
import { CodenamesApiService } from '../../services/codenames-api.service';
import {FormsModule} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  error: string | null = null;

  constructor(private apiService: CodenamesApiService, private router: Router) { }

  async onLogin() {
    this.error = null;
    const response = await this.apiService.login(this.username, this.password)
    if(response.success) {
      this.router.navigateByUrl("/")
    } else {
      this.error = response.message
    }
  }

  async onRegister() {
    this.error = null;
    if(this.username==='' || this.password==='') {
      this.error = "Veuillez renseigner un nom d'utilisateur et un mot de passe"
    } else {
      const response = await this.apiService.register(this.username, this.password)
      if(response.success) {
        this.onLogin()
      } else {
        this.error = response.message
      }
    }
  }
}
