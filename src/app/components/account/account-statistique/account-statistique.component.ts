import { Component, Inject, OnDestroy, AfterViewInit, PLATFORM_ID } from '@angular/core';
import { Subscription } from 'rxjs';
import { CodenamesApiService } from '../../../services/codenames-api.service';
import { Statistics } from '../../../models/statistics';
import { TitleCasePipe, isPlatformBrowser } from '@angular/common';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-account-statistique',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    TitleCasePipe
  ],
  templateUrl: './account-statistique.component.html',
  styleUrl: './account-statistique.component.scss'
})
export class AccountStatistiqueComponent implements AfterViewInit, OnDestroy {

  statistics: Statistics = {
    nbGames: 0,
    avgScore: 0,
    percentageSuccess: 0,
    avgNbRounds: 0
  };
  listeSouscriptions: Subscription[] = [];
  
  constructor(
    private codenamesApiService: CodenamesApiService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    
  }

  ngAfterViewInit(): void {
    if(isPlatformBrowser(this.platformId)) {
      this.listeSouscriptions.push(this.codenamesApiService.getStatistics().subscribe({
        next: (stats) => {
          this.statistics = stats;
        }
      }));
    }
  }

  ngOnDestroy(): void {
      for (let souscription of this.listeSouscriptions) {
        souscription.unsubscribe();
      }
  }
}
