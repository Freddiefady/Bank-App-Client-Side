import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClientService } from '../../services/client';
import { TransactionService } from '../../services/transaction';
import { Client } from '../../models/Client';
import { CreateTransactionRequest } from '../../models/Transaction';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-transaction.html',
  // styleUrls: ['./add-transaction.css']
})
export class AddTransaction implements OnInit {
  clients: Client[] = [];
  selectedClient: Client | null = null;

  transaction: CreateTransactionRequest = {
    clientId: 0,
    transactionType: '',
    transactionAmount: 0,
    description: ''
  };

  isLoading = false;
  isLoadingClients = true;
  errorMessage = '';
  successMessage = '';

  constructor(
    private clientService: ClientService,
    private transactionService: TransactionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.isLoadingClients = true;
    this.clientService.getAllClients().subscribe({
      next: (clients) => {
        this.clients = clients;
        this.isLoadingClients = false;
      },
      error: (error) => {
        console.error('Error loading clients:', error);
        this.isLoadingClients = false;
        this.errorMessage = 'Failed to load clients.';
      }
    });
  }

  onClientChange(): void {
    this.selectedClient = this.clients.find(c => c.clientId === this.transaction.clientId) || null;
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    this.transactionService.recordTransaction(this.transaction).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = `${this.transaction.transactionType} of ${response.transactionAmount} completed successfully! New balance: ${response.balanceAfterTransaction}`;
        setTimeout(() => {
          this.router.navigate(['/transactions']);
        }, 2000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to process transaction. Please try again.';
      }
    });
  }

  getMaxWithdrawal(): number {
    if (!this.selectedClient) return 0;
    return this.selectedClient.currentBalance + this.selectedClient.maxCreditBalance;
  }
}
