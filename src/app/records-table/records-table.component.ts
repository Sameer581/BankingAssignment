import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Transactions } from '../transactions';

@Component({
  selector: 'app-records-table',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './records-table.component.html',
  styleUrl: './records-table.component.css'
})
export class RecordsTableComponent implements OnInit {
  allTransactions: any[] = [];
  displayedTransactions: any[] = [];
  selectedDate: string = '';

  getTransactions():any[] {
    return Transactions
  }

  ngOnInit(): void {
    this.allTransactions = this.getTransactions();
    this.displayedTransactions = [...this.allTransactions];
  }

  getTypeLabel(type: number): string {
    return type === 1 ? 'Credit' : 'Debit';
  }

  onFilter(): void {
    if (!this.selectedDate) return;
    this.displayedTransactions = this.allTransactions.filter(
      tx => tx.date === this.selectedDate
    );
  }

  sortByAmount(): void {
    this.displayedTransactions = [...this.displayedTransactions].sort(
      (a, b) => a.amount - b.amount
    );
  }
}


