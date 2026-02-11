import { Component, input, output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { JobOffer } from '../../../models/job.model';
import { TruncatePipe } from '../../../pipes/truncate.pipe';
import { AuthService } from '../../../services/auth.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-job-card',
  standalone: true,
  imports: [CommonModule, DatePipe, TruncatePipe],
  templateUrl: './job-card.component.html'
})
export class JobCardComponent {
  private readonly authService = inject(AuthService);

  job = input.required<JobOffer>();
  isFavorite = input<boolean>(false);
  addToFavorites = output<JobOffer>();
  trackApplication = output<JobOffer>();

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated;
  }

  onAddToFavorites(): void {
    this.addToFavorites.emit(this.job());
  }

  onTrackApplication(): void {
    this.trackApplication.emit(this.job());
  }

  openOffer(): void {
    window.open(this.job().url, '_blank');
  }
}
