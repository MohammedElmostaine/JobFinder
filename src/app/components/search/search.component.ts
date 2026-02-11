import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';
import { ApplicationService } from '../../services/application.service';
import { JobOffer, JobSearchParams, JobSearchResult } from '../../models/job.model';
import { FavoriteOffer } from '../../models/favorite.model';
import { Application } from '../../models/application.model';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { JobCardComponent } from './job-card/job-card.component';
import * as FavoritesActions from '../../store/favorites/favorites.actions';
import { selectAllFavorites } from '../../store/favorites/favorites.selectors';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, JobCardComponent],
  templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {
  private readonly jobService = inject(JobService);
  private readonly authService = inject(AuthService);
  private readonly applicationService = inject(ApplicationService);
  private readonly store = inject(Store);

  jobs: JobOffer[] = [];
  isLoading = false;
  errorMessage = '';
  hasSearched = false;

  // Favoris IDs pour l'indicateur visuel
  favoriteOfferIds = new Set<string>();

  // Pagination
  currentPage = 0;
  totalPages = 0;
  totalResults = 0;

  // Garder les derniers paramètres de recherche pour la pagination
  private lastSearchParams: JobSearchParams = { title: '', location: '', page: 0 };

  ngOnInit(): void {
    // Charger les favoris si l'utilisateur est connecté
    const user = this.authService.currentUser;
    if (user?.id) {
      this.store.dispatch(FavoritesActions.loadFavorites({ userId: user.id }));
      this.store.select(selectAllFavorites).subscribe((favorites: FavoriteOffer[]) => {
        this.favoriteOfferIds = new Set(favorites.map(f => f.offerId));
      });
    }

    // Charger les dernières offres au démarrage pour ne pas afficher une page vide
    this.executeSearch(this.lastSearchParams);
  }

  isFavorite(jobId: string): boolean {
    return this.favoriteOfferIds.has(jobId);
  }

  onSearch(params: JobSearchParams): void {
    this.lastSearchParams = { ...params };
    this.currentPage = params.page;
    this.executeSearch(params);
  }

  onPageChange(page: number): void {
    this.lastSearchParams.page = page;
    this.currentPage = page;
    this.executeSearch(this.lastSearchParams);
    // Scroll vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private executeSearch(params: JobSearchParams): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.hasSearched = true;

    this.jobService.searchJobs(params).subscribe({
      next: (result: JobSearchResult) => {
        this.jobs = result.jobs;
        this.totalResults = result.totalResults;
        this.totalPages = result.totalPages;
        this.currentPage = result.currentPage;
        this.isLoading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.jobs = [];
        this.isLoading = false;
      }
    });
  }

  onAddToFavorites(job: JobOffer): void {
    const user = this.authService.currentUser;
    if (!user?.id) return;

    // Vérifier si déjà en favori
    if (this.isFavorite(job.id)) {
      alert(`"${job.title}" est déjà dans vos favoris.`);
      return;
    }

    const favorite: FavoriteOffer = {
      userId: user.id,
      offerId: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      url: job.url,
      apiSource: job.apiSource,
      dateAdded: new Date().toISOString()
    };

    this.store.dispatch(FavoritesActions.addFavorite({ favorite }));
  }

  onTrackApplication(job: JobOffer): void {
    const user = this.authService.currentUser;
    if (!user?.id) return;

    const application: Application = {
      userId: user.id,
      offerId: job.id,
      apiSource: job.apiSource,
      title: job.title,
      company: job.company,
      location: job.location,
      url: job.url,
      status: 'en_attente',
      notes: '',
      dateAdded: new Date().toISOString()
    };

    this.applicationService.addApplication(application).subscribe({
      next: () => {
        alert(`Candidature pour "${job.title}" enregistrée !`);
      },
      error: (err: Error) => {
        alert(`Erreur : ${err.message}`);
      }
    });
  }

  // Générer les numéros de pages pour la pagination
  get pageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(0, this.currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(this.totalPages, start + maxVisible);
    start = Math.max(0, end - maxVisible);

    for (let i = start; i < end; i++) {
      pages.push(i);
    }
    return pages;
  }
}
