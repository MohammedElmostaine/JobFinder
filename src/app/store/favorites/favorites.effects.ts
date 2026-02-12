import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { FavoritesService } from '../../services/favorites.service';
import * as FavoritesActions from './favorites.actions';
import { FavoriteOffer } from '../../models/favorite.model';

@Injectable()
export class FavoritesEffects {
  private readonly actions$ = inject(Actions);
  private readonly favoritesService = inject(FavoritesService);

  loadFavorites$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.loadFavorites),
      mergeMap(({ userId }) =>
        this.favoritesService.getFavorites(userId).pipe(
          map((favorites: FavoriteOffer[]) =>
            FavoritesActions.loadFavoritesSuccess({ favorites })
          ),
          catchError((error: Error) =>
            of(FavoritesActions.loadFavoritesFailure({ error: error.message }))
          )
        )
      )
    )
  );

  addFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.addFavorite),
      mergeMap(({ favorite }) =>
        this.favoritesService.addFavorite(favorite).pipe(
          map((saved: FavoriteOffer) =>
            FavoritesActions.addFavoriteSuccess({ favorite: saved })
          ),
          catchError((error: Error) =>
            of(FavoritesActions.addFavoriteFailure({ error: error.message }))
          )
        )
      )
    )
  );

  removeFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.removeFavorite),
      mergeMap(({ favoriteId }) =>
        this.favoritesService.removeFavorite(favoriteId).pipe(
          map(() =>
            FavoritesActions.removeFavoriteSuccess({ favoriteId })
          ),
          catchError((error: Error) =>
            of(FavoritesActions.removeFavoriteFailure({ error: error.message }))
          )
        )
      )
    )
  );
}
