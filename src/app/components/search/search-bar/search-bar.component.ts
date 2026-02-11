import { Component, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { JobSearchParams } from '../../../models/job.model';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-bar.component.html'
})
export class SearchBarComponent {
  private readonly fb = new FormBuilder();

  isLoading = input<boolean>(false);
  search = output<JobSearchParams>();

  searchForm: FormGroup = this.fb.group({
    title: [''],
    location: [''],
    category: ['']
  });

  // Localisations disponibles via The Muse API
  locations: string[] = [
    'New York, NY',
    'San Francisco, CA',
    'Chicago, IL',
    'Los Angeles, CA',
    'London, United Kingdom',
    'Paris, France',
    'Berlin, Germany',
    'Toronto, Canada',
    'Remote',
    'Flexible / Remote'
  ];

  onSubmit(): void {
    const formValue = this.searchForm.value;
    this.search.emit({
      title: formValue.title || '',
      location: formValue.location || '',
      page: 0,
      category: formValue.category || ''
    });
  }

  onClear(): void {
    this.searchForm.reset();
    this.search.emit({
      title: '',
      location: '',
      page: 0
    });
  }
}
