import { Component } from '@angular/core';
import { RegisterFormComponent } from '../register-form/register-form.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RegisterFormComponent],
  template: `
    <div class="container">
      <div class="row justify-content-center mt-5">
        <div class="col-md-6 col-lg-5">
          <div class="text-center mb-4">
            <h1 class="fw-bold text-primary">
              <i class="bi bi-briefcase-fill me-2"></i>JobFinder
            </h1>
            <p class="text-muted">Créez votre compte pour sauvegarder vos offres</p>
          </div>
          <app-register-form />
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {}
