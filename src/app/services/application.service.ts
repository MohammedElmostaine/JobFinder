import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Application, ApplicationStatus } from '../models/application.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private readonly apiUrl = `${environment.apiUrl}/applications`;
  private readonly http = inject(HttpClient);

  /**
   * Récupérer toutes les candidatures d'un utilisateur
   */
  getApplications(userId: number): Observable<Application[]> {
    return this.http.get<Application[]>(this.apiUrl, {
      params: { userId: userId.toString() }
    }).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors du chargement des candidatures'))
      )
    );
  }

  /**
   * Ajouter une candidature
   */
  addApplication(application: Application): Observable<Application> {
    return this.http.post<Application>(this.apiUrl, application).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors de l\'ajout de la candidature'))
      )
    );
  }

  /**
   * Mettre à jour le statut d'une candidature
   */
  updateStatus(applicationId: number, status: ApplicationStatus): Observable<Application> {
    return this.http.patch<Application>(`${this.apiUrl}/${applicationId}`, { status }).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors de la mise à jour du statut'))
      )
    );
  }

  /**
   * Mettre à jour les notes d'une candidature
   */
  updateNotes(applicationId: number, notes: string): Observable<Application> {
    return this.http.patch<Application>(`${this.apiUrl}/${applicationId}`, { notes }).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors de la mise à jour des notes'))
      )
    );
  }

  /**
   * Supprimer une candidature
   */
  removeApplication(applicationId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${applicationId}`).pipe(
      catchError((error: { message?: string }) =>
        throwError(() => new Error(error.message || 'Erreur lors de la suppression de la candidature'))
      )
    );
  }
}
