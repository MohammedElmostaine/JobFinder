import { createReducer, on } from '@ngrx/store';
import { FavoriteOffer } from '../../models/favorite.model';
import * as FavoritesActions from './favorites.actions';

export interface FavoritesState {
  favorites: FavoriteOffer[];
  loading: boolean;
  error: string | null;
}

export const initialState: FavoritesState = {
  favorites: [],
  loading: false,
  error: null
};

export const favoritesReducer = createReducer(
  initialState,

  // Load
  on(FavoritesActions.loadFavorites, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(FavoritesActions.loadFavoritesSuccess, (state, { favorites }) => ({
    ...state,
    favorites,
    loading: false
  })),
  on(FavoritesActions.loadFavoritesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Add
  on(FavoritesActions.addFavoriteSuccess, (state, { favorite }) => ({
    ...state,
    favorites: [...state.favorites, favorite]
  })),
  on(FavoritesActions.addFavoriteFailure, (state, { error }) => ({
    ...state,
    error
  })),

  // Remove
  on(FavoritesActions.removeFavoriteSuccess, (state, { favoriteId }) => ({
    ...state,
    favorites: state.favorites.filter(f => f.id !== favoriteId)
  })),
  on(FavoritesActions.removeFavoriteFailure, (state, { error }) => ({
    ...state,
    error
  })),

  // Clear (logout)
  on(FavoritesActions.clearFavorites, () => initialState)
);
