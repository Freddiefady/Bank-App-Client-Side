import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../models/Transaction';

@Component({
  selector: 'app-transaction-log',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './transactions.html',
})
export class Transactions implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  searchTerm = '';
  filterType = 'all';
  isLoading = true;
  errorMessage = '';

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.transactionService.getAllTransactions().subscribe({
      next: (transactions) => {
        this.transactions = transactions;
        this.filteredTransactions = transactions;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load transactions. Please try again.';
        this.isLoading = false;
        console.error('Error loading transactions:', error);
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.transactions];

    // Apply type filter
    if (this.filterType !== 'all') {
      filtered = filtered.filter(t => t.transactionType === this.filterType);
    }

    // Apply search filter
    const term = this.searchTerm.toLowerCase().trim();
    if (term) {
      filtered = filtered.filter(t =>
        t.clientName.toLowerCase().includes(term) ||
        t.accountNumber.toLowerCase().includes(term) ||
        t.description?.toLowerCase().includes(term)
      );
    }

    this.filteredTransactions = filtered;
  }

  getTotalDeposits(): number {
    return this.filteredTransactions
      .filter(t => t.transactionType === 'Deposit')
      .reduce((sum, t) => sum + t.transactionAmount, 0);
  }

  getTotalWithdrawals(): number {
    return this.filteredTransactions
      .filter(t => t.transactionType === 'Withdraw')
      .reduce((sum, t) => sum + t.transactionAmount, 0);
  }
}
