import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProfileFormComponent } from './profile-form/profile-form.component';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ProfileFormComponent],
  template: `
    <div class="container">
      <div class="row justify-content-center mt-5">
        <div class="col-md-8 col-lg-6">
          @if (user) {
            <app-profile-form
              [user]="user"
              (updateProfile)="onUpdateProfile($event)"
              (deleteAccount)="onDeleteAccount()"
            />
            @if (errorMessage) {
              <div class="alert alert-danger mt-3">
                <i class="bi bi-exclamation-triangle me-2"></i>{{ errorMessage }}
              </div>
            }
            @if (successMessage) {
              <div class="alert alert-success mt-3">
                <i class="bi bi-check-circle me-2"></i>{{ successMessage }}
              </div>
            }
          } @else {
            <div class="alert alert-warning text-center">
              <i class="bi bi-exclamation-triangle me-2"></i>Vous devez être connecté pour accéder à cette page.
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  user: User | null = this.authService.currentUser;
  errorMessage = '';
  successMessage = '';

  onUpdateProfile(data: Partial<User> & { password?: string }): void {
    if (!this.user?.id) return;

    this.errorMessage = '';
    this.successMessage = '';

    this.authService.updateProfile(this.user.id, data).subscribe({
      next: (updatedUser: User) => {
        this.user = updatedUser;
        this.successMessage = 'Profil mis à jour avec succès !';
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }

  onDeleteAccount(): void {
    if (!this.user?.id) return;

    this.authService.deleteAccount(this.user.id).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }
}
