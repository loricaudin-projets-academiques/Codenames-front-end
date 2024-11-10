import { Component } from '@angular/core';
import { CodenamesApiService } from '../../services/codenames-api.service';
import {FormsModule} from '@angular/forms';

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

  constructor(private apiService: CodenamesApiService) { }

  async onLogin() {
    this.error = null;
    const response = await this.apiService.login(this.username, this.password)
    if(response.success) {
      return;
    } else {
      this.error = response.message
    }
  }

  async onRegister() {
    this.error = null;
    const response = await this.apiService.register(this.username, this.password)
    if(response.success) {
      this.onLogin()
    } else {
      this.error = response.message
    }
  }
}
