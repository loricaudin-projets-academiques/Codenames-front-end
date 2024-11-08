import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatButton} from "@angular/material/button";
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatButton,
    RouterModule,
    FormsModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  title: string = ''
  constructor(private router: Router){}
  
}
