import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { AuthService } from '../../services/auth.service';
import { Application, ApplicationStatus } from '../../models/application.model';
import { ApplicationCardComponent } from './application-card/application-card.component';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, RouterLink, ApplicationCardComponent],
  templateUrl: './applications.component.html'
})
export class ApplicationsComponent implements OnInit {
  private readonly applicationService = inject(ApplicationService);
  private readonly authService = inject(AuthService);

  applications: Application[] = [];
  isLoading = false;
  errorMessage = '';

  // Filtrage par statut
  filterStatus: ApplicationStatus | 'all' = 'all';

  get filteredApplications(): Application[] {
    if (this.filterStatus === 'all') {
      return this.applications;
    }
    return this.applications.filter(app => app.status === this.filterStatus);
  }

  get countByStatus(): { enAttente: number; accepte: number; refuse: number } {
    return {
      enAttente: this.applications.filter(a => a.status === 'en_attente').length,
      accepte: this.applications.filter(a => a.status === 'accepté').length,
      refuse: this.applications.filter(a => a.status === 'refusé').length
    };
  }

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    const user = this.authService.currentUser;
    if (!user?.id) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.applicationService.getApplications(user.id).subscribe({
      next: (applications: Application[]) => {
        this.applications = applications;
        this.isLoading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.isLoading = false;
      }
    });
  }

  onFilterChange(status: ApplicationStatus | 'all'): void {
    this.filterStatus = status;
  }

  onRemoveApplication(application: Application): void {
    if (!application.id) return;

    this.applicationService.removeApplication(application.id).subscribe({
      next: () => {
        this.applications = this.applications.filter(a => a.id !== application.id);
      },
      error: (err: Error) => {
        alert(`Erreur : ${err.message}`);
      }
    });
  }

  onUpdateStatus(event: { application: Application; status: ApplicationStatus }): void {
    if (!event.application.id) return;

    this.applicationService.updateStatus(event.application.id, event.status).subscribe({
      next: (updated: Application) => {
        const index = this.applications.findIndex(a => a.id === updated.id);
        if (index !== -1) {
          this.applications[index] = updated;
          // Forcer la détection du changement
          this.applications = [...this.applications];
        }
      },
      error: (err: Error) => {
        alert(`Erreur : ${err.message}`);
      }
    });
  }

  onUpdateNotes(event: { application: Application; notes: string }): void {
    if (!event.application.id) return;

    this.applicationService.updateNotes(event.application.id, event.notes).subscribe({
      next: (updated: Application) => {
        const index = this.applications.findIndex(a => a.id === updated.id);
        if (index !== -1) {
          this.applications[index] = updated;
          this.applications = [...this.applications];
        }
      },
      error: (err: Error) => {
        alert(`Erreur : ${err.message}`);
      }
    });
  }
}
