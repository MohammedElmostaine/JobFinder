import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { FavoriteOffer } from '../../models/favorite.model';
import { AuthService } from '../../services/auth.service';
import { ApplicationService } from '../../services/application.service';
import { Application } from '../../models/application.model';
import { FavoriteCardComponent } from './favorite-card/favorite-card.component';
import * as FavoritesActions from '../../store/favorites/favorites.actions';
import { selectAllFavorites, selectFavoritesLoading, selectFavoritesError } from '../../store/favorites/favorites.selectors';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, FavoriteCardComponent],
  templateUrl: './favorites.component.html'
})
export class FavoritesComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly authService = inject(AuthService);
  private readonly applicationService = inject(ApplicationService);

  favorites$: Observable<FavoriteOffer[]> = this.store.select(selectAllFavorites);
  isLoading$: Observable<boolean> = this.store.select(selectFavoritesLoading);
  error$: Observable<string | null> = this.store.select(selectFavoritesError);

  ngOnInit(): void {
    const user = this.authService.currentUser;
    if (user?.id) {
      this.store.dispatch(FavoritesActions.loadFavorites({ userId: user.id }));
    }
  }

  onRemoveFavorite(favorite: FavoriteOffer): void {
    if (favorite.id) {
      this.store.dispatch(FavoritesActions.removeFavorite({ favoriteId: favorite.id }));
    }
  }

  onTrackApplication(favorite: FavoriteOffer): void {
    const user = this.authService.currentUser;
    if (!user?.id) return;

    const application: Application = {
      userId: user.id,
      offerId: favorite.offerId,
      apiSource: favorite.apiSource,
      title: favorite.title,
      company: favorite.company,
      location: favorite.location,
      url: favorite.url,
      status: 'en_attente',
      notes: '',
      dateAdded: new Date().toISOString()
    };

    this.applicationService.addApplication(application).subscribe({
      next: () => {
        alert(`Candidature pour "${favorite.title}" ajoutée avec succès !`);
      },
      error: (err: Error) => {
        alert(`Erreur : ${err.message}`);
      }
    });
  }
}
