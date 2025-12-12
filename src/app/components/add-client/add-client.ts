import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClientService } from '../../services/client';
import { CreateClientRequest } from '../../models/Client';

@Component({
  selector: 'app-add-client',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-client.html',
})
export class AddClient {
  client: CreateClientRequest = {
    name: '',
    nationalId: '',
    age: 18,
    accountNumber: '',
    maxCreditBalance: 0
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private clientService: ClientService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    this.clientService.addClient(this.client).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = `Client "${response.name}" added successfully!`;
        setTimeout(() => {
          this.router.navigate(['/clients']);
        }, 1500);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to add client. Please try again.';
      }
    });
  }

  generateAccountNumber(): void {
    const randomNum = Math.floor(1000000000 + Math.random() * 9000000000);
    this.client.accountNumber = 'ACC' + randomNum;
  }
}
