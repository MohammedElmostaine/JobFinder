import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container text-center mt-5">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <h1 class="display-4 fw-bold text-primary mb-3">
            <i class="bi bi-briefcase-fill me-2"></i>Bienvenue sur JobFinder
          </h1>
          <p class="lead text-muted mb-4">
            Trouvez votre emploi idéal parmi des milliers d'offres provenant de sources internationales.
            Sauvegardez vos favoris et suivez vos candidatures en un seul endroit.
          </p>
          <div class="d-flex gap-3 justify-content-center">
            <a routerLink="/search" class="btn btn-primary btn-lg">
              <i class="bi bi-search me-2"></i>Rechercher un emploi
            </a>
            <a routerLink="/register" class="btn btn-outline-primary btn-lg">
              <i class="bi bi-person-plus me-2"></i>Créer un compte
            </a>
          </div>

          <div class="row mt-5 g-4">
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="bi bi-search display-4 text-primary mb-3"></i>
                  <h5 class="card-title">Rechercher</h5>
                  <p class="card-text text-muted">Recherchez des offres d'emploi par mots-clés et localisation</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="bi bi-heart display-4 text-danger mb-3"></i>
                  <h5 class="card-title">Favoris</h5>
                  <p class="card-text text-muted">Sauvegardez les offres qui vous intéressent pour y revenir plus tard</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="bi bi-clipboard-check display-4 text-success mb-3"></i>
                  <h5 class="card-title">Candidatures</h5>
                  <p class="card-text text-muted">Suivez l'état de vos candidatures en temps réel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {}
