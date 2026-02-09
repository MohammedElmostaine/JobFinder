import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'JobFinder - Accueil'
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./components/auth/login/login.component').then(m => m.LoginComponent),
    title: 'JobFinder - Connexion'
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./components/auth/register/register.component').then(m => m.RegisterComponent),
    title: 'JobFinder - Inscription'
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./components/search/search.component').then(m => m.SearchComponent),
    title: 'JobFinder - Recherche d\'emplois'
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/profile/profile.component').then(m => m.ProfileComponent),
    title: 'JobFinder - Mon Profil'
  },
  {
    path: 'favorites',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/favorites/favorites.component').then(m => m.FavoritesComponent),
    title: 'JobFinder - Mes Favoris'
  },
  {
    path: 'applications',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/applications/applications.component').then(m => m.ApplicationsComponent),
    title: 'JobFinder - Mes Candidatures'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
