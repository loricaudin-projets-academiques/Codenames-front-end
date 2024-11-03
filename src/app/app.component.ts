import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButton} from "@angular/material/button";
import {ToolbarComponent} from "./components/toolbar/toolbar.component";
import { CodenamesApiService } from './services/codenames-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatButton, ToolbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'codenames-front-end';

  constructor(codeNamesService: CodenamesApiService) {
    codeNamesService.getStatistics();
  }
}
