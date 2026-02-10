import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

/**
 * Intercepteur HTTP centralisé pour la gestion des erreurs
 * Traduit les codes HTTP en messages utilisateur compréhensibles
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Une erreur inattendue est survenue.';

      if (error.error instanceof ErrorEvent) {
        // Erreur côté client (réseau, etc.)
        errorMessage = `Erreur réseau : ${error.error.message}`;
      } else {
        // Erreur côté serveur
        switch (error.status) {
          case 0:
            errorMessage = 'Impossible de contacter le serveur. Vérifiez votre connexion.';
            break;
          case 400:
            errorMessage = 'Requête invalide. Vérifiez les données envoyées.';
            break;
          case 401:
            errorMessage = 'Non autorisé. Veuillez vous reconnecter.';
            break;
          case 403:
            errorMessage = 'Accès interdit.';
            break;
          case 404:
            errorMessage = 'Ressource introuvable.';
            break;
          case 500:
            errorMessage = 'Erreur interne du serveur. Réessayez plus tard.';
            break;
          default:
            errorMessage = `Erreur ${error.status} : ${error.statusText}`;
        }
      }

      console.error('[HTTP Error]', error.status, errorMessage, error);
      return throwError(() => new Error(errorMessage));
    })
  );
};
