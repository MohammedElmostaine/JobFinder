import { Component, input, output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Application, ApplicationStatus } from '../../../models/application.model';

@Component({
  selector: 'app-application-card',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule],
  templateUrl: './application-card.component.html'
})
export class ApplicationCardComponent {
  application = input.required<Application>();
  removeApplication = output<Application>();
  updateStatus = output<{ application: Application; status: ApplicationStatus }>();
  updateNotes = output<{ application: Application; notes: string }>();

  isEditingNotes = false;
  editedNotes = '';

  get statusClass(): string {
    switch (this.application().status) {
      case 'accepté': return 'bg-success';
      case 'refusé': return 'bg-danger';
      default: return 'bg-warning text-dark';
    }
  }

  get statusLabel(): string {
    switch (this.application().status) {
      case 'en_attente': return 'En attente';
      case 'accepté': return 'Accepté';
      case 'refusé': return 'Refusé';
      default: return this.application().status;
    }
  }

  onStatusChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const status = select.value as ApplicationStatus;
    this.updateStatus.emit({ application: this.application(), status });
  }

  onRemove(): void {
    if (confirm(`Supprimer la candidature pour "${this.application().title}" ?`)) {
      this.removeApplication.emit(this.application());
    }
  }

  startEditNotes(): void {
    this.editedNotes = this.application().notes;
    this.isEditingNotes = true;
  }

  saveNotes(): void {
    this.updateNotes.emit({ application: this.application(), notes: this.editedNotes });
    this.isEditingNotes = false;
  }

  cancelEditNotes(): void {
    this.isEditingNotes = false;
  }

  openOffer(): void {
    window.open(this.application().url, '_blank');
  }
}
