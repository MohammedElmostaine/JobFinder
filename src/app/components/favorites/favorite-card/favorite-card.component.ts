import { Component, input, output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FavoriteOffer } from '../../../models/favorite.model';

@Component({
  selector: 'app-favorite-card',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './favorite-card.component.html'
})
export class FavoriteCardComponent {
  favorite = input.required<FavoriteOffer>();
  removeFavorite = output<FavoriteOffer>();
  trackApplication = output<FavoriteOffer>();

  onRemove(): void {
    this.removeFavorite.emit(this.favorite());
  }

  onTrack(): void {
    this.trackApplication.emit(this.favorite());
  }

  openOffer(): void {
    window.open(this.favorite().url, '_blank');
  }
}
