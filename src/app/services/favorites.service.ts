import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { FavoriteOffer } from '../models/favorite.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly apiUrl = `${environment.apiUrl}/favoritesOffers`;
  private readonly http = inject(HttpClient);

  /**
   * Récupérer tous les favoris d'un utilisateur
   */
  getFavorites(userId: number): Observable<FavoriteOffer[]> {
    return this.http.get<FavoriteOffer[]>(this.apiUrl, {
      params: { userId: userId.toString() }
    }).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors du chargement des favoris'))
      )
    );
  }

  /**
   * Ajouter une offre aux favoris
   */
  addFavorite(favorite: FavoriteOffer): Observable<FavoriteOffer> {
    return this.http.post<FavoriteOffer>(this.apiUrl, favorite).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors de l\'ajout aux favoris'))
      )
    );
  }

  /**
   * Supprimer un favori par son ID
   */
  removeFavorite(favoriteId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${favoriteId}`).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors de la suppression du favori'))
      )
    );
  }
}
