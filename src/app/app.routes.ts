import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard),canActivate: [authGuard],
    },
    {
        path: 'clients', loadComponent: () => import('./components/client-list/client-list').then(m => m.ClientList), canActivate: [authGuard],
    },
    {
        path: 'add-client', loadComponent: () => import('./components/add-client/add-client').then(m => m.AddClient), canActivate: [authGuard],
    },
    {
        path: 'transactions', loadComponent: () => import('./components/transactions/transactions').then(m => m.Transactions), canActivate: [authGuard],
    },
    {
        path: 'add-transaction', loadComponent: () => import('./components/add-transaction/add-transaction').then(m => m.AddTransaction), canActivate: [authGuard],
    },
    { path: '**', redirectTo: 'login' },
];
