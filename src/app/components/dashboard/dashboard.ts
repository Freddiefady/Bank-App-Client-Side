import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { ClientService } from '../../services/client';
import { TransactionService } from '../../services/transaction';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  // styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  username: string | null = '';
  totalClients = 0;
  totalTransactions = 0;
  isLoading = true;

  constructor(
    private authService: AuthService,
    private clientService: ClientService,
    private transactionService: TransactionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;

    this.clientService.getAllClients().subscribe({
      next: (clients) => {
        this.totalClients = clients.length;
      },
      error: (error) => console.error('Error loading clients:', error)
    });

    this.transactionService.getAllTransactions().subscribe({
      next: (transactions) => {
        this.totalTransactions = transactions.length;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading transactions:', error);
        this.isLoading = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
