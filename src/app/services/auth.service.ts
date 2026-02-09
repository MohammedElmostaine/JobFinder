import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, switchMap, catchError, tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';
import { User, LoginCredentials, RegisterData } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/users`;
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  get isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Login: vérifie email/password contre la table "users" de db.json
   * Si valide : l'objet utilisateur (sans mot de passe) est stocké dans sessionStorage
   */
  login(credentials: LoginCredentials): Observable<User> {
    return this.http.get<User[]>(this.apiUrl, {
      params: { email: credentials.email, password: credentials.password }
    }).pipe(
      map((users: User[]) => {
        if (users.length === 0) {
          throw new Error('Email ou mot de passe incorrect');
        }
        const user = users[0];
        // Stocker l'utilisateur SANS le mot de passe dans sessionStorage
        const safeUser: User = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email
        };
        this.storeUser(safeUser);
        this.currentUserSubject.next(safeUser);
        return safeUser;
      }),
      catchError((err: { message?: string }) => {
        return throwError(() => new Error(err.message || 'Erreur de connexion'));
      })
    );
  }

  /**
   * Inscription: crée un nouvel utilisateur après vérification de l'unicité de l'email
   */
  register(data: RegisterData): Observable<User> {
    // Vérifier d'abord si l'email existe déjà
    return this.http.get<User[]>(this.apiUrl, {
      params: { email: data.email }
    }).pipe(
      switchMap((existingUsers: User[]) => {
        if (existingUsers.length > 0) {
          return throwError(() => new Error('Cet email est déjà utilisé'));
        }
        return this.http.post<User>(this.apiUrl, data);
      }),
      map((user: User) => {
        const safeUser: User = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email
        };
        this.storeUser(safeUser);
        this.currentUserSubject.next(safeUser);
        return safeUser;
      }),
      catchError((err: { message?: string }) => {
        return throwError(() => new Error(err.message || "Erreur lors de l'inscription"));
      })
    );
  }

  /**
   * Déconnexion: supprime l'utilisateur du sessionStorage
   */
  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(null);
  }

  /**
   * Modifier les informations personnelles (nom, prénom, email, mot de passe)
   */
  updateProfile(userId: number, data: Partial<User> & { password?: string }): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${userId}`, data).pipe(
      tap((updatedUser: User) => {
        const safeUser: User = {
          id: updatedUser.id,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          email: updatedUser.email
        };
        this.storeUser(safeUser);
        this.currentUserSubject.next(safeUser);
      }),
      catchError((err: { message?: string }) => {
        return throwError(() => new Error(err.message || 'Erreur lors de la mise à jour du profil'));
      })
    );
  }

  /**
   * Supprimer son compte
   */
  deleteAccount(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${userId}`).pipe(
      tap(() => {
        this.logout();
      }),
      catchError((err: { message?: string }) => {
        return throwError(() => new Error(err.message || 'Erreur lors de la suppression du compte'));
      })
    );
  }

  /**
   * Récupérer l'utilisateur stocké dans sessionStorage
   */
  private getStoredUser(): User | null {
    if (isPlatformBrowser(this.platformId)) {
      const stored = sessionStorage.getItem('currentUser');
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  /**
   * Stocker l'utilisateur dans sessionStorage (sans mot de passe)
   */
  private storeUser(user: User): void {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem('currentUser', JSON.stringify(user));
    }
  }
}
