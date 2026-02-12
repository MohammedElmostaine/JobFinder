import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FavoritesState } from './favorites.reducer';

export const selectFavoritesState = createFeatureSelector<FavoritesState>('favorites');

export const selectAllFavorites = createSelector(
  selectFavoritesState,
  (state) => state.favorites
);

export const selectFavoritesLoading = createSelector(
  selectFavoritesState,
  (state) => state.loading
);

export const selectFavoritesError = createSelector(
  selectFavoritesState,
  (state) => state.error
);

/**
 * Vérifie si une offre est déjà dans les favoris (par offerId)
 */
export const selectIsFavorite = (offerId: string) =>
  createSelector(
    selectAllFavorites,
    (favorites) => favorites.some(f => f.offerId === offerId)
  );

/**
 * Récupère l'objet favori correspondant à un offerId
 */
export const selectFavoriteByOfferId = (offerId: string) =>
  createSelector(
    selectAllFavorites,
    (favorites) => favorites.find(f => f.offerId === offerId) || null
  );
