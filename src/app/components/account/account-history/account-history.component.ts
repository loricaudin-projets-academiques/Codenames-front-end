import { Component } from '@angular/core';
import {MatDivider} from "@angular/material/divider";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable
} from "@angular/material/table";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";


@Component({
  selector: 'app-account-history',
  standalone: true,
  imports: [
    MatDivider,
    MatProgressSpinner,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatCellDef,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle
  ],
  templateUrl: './account-history.component.html',
  styleUrl: './account-history.component.scss'
})
export class AccountHistoryComponent {

  protected gameHistory: any[] = [];

  displayedColumns: string[] = ['date', 'nb_rounds', 'won', 'score' ];
  dataSource = this.gameHistory;

  constructor() {
  }







}
