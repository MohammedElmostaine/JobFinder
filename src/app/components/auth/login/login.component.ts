import { Component } from '@angular/core';
import { LoginFormComponent } from '../login-form/login-form.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [LoginFormComponent],
  template: `
    <div class="container">
      <div class="row justify-content-center mt-5">
        <div class="col-md-6 col-lg-5">
          <div class="text-center mb-4">
            <h1 class="fw-bold text-primary">
              <i class="bi bi-briefcase-fill me-2"></i>JobFinder
            </h1>
            <p class="text-muted">Connectez-vous pour accéder à votre espace</p>
          </div>
          <app-login-form />
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {}
