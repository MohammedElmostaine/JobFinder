import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { JobOffer, JobSearchParams, JobSearchResult } from '../models/job.model';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private readonly http = inject(HttpClient);

  // The Muse API - Global, gratuit sans clé (500 req/h)
  private readonly baseUrl = 'https://www.themuse.com/api/public/jobs';

  /**
   * Recherche des offres d'emploi via The Muse API
   * Filtre côté client par titre (le brief exige que seul le titre contient le mot-clé)
   */
  searchJobs(params: JobSearchParams): Observable<JobSearchResult> {
    let httpParams = new HttpParams()
      .set('page', params.page.toString())
      .set('descending', 'true'); // Tri par date décroissant

    if (params.location) {
      httpParams = httpParams.set('location', params.location);
    }

    if (params.category) {
      httpParams = httpParams.set('category', params.category);
    }

    return this.http.get<TheMuseResponse>(this.baseUrl, { params: httpParams }).pipe(
      map((response: TheMuseResponse) => {
        // Filtrer par titre uniquement (exigence métier)
        let jobs = response.results.map((job: TheMuseJob) => this.mapToJobOffer(job));

        if (params.title && params.title.trim() !== '') {
          const title = params.title.toLowerCase().trim();
          jobs = jobs.filter((job: JobOffer) =>
            job.title.toLowerCase().includes(title)
          );
        }

        return {
          jobs,
          totalResults: response.total,
          currentPage: response.page,
          totalPages: response.page_count
        };
      }),
      catchError((error: { status?: number; message?: string }) => {
        console.error('Erreur lors de la recherche:', error);
        return throwError(() =>
          new Error('Impossible de récupérer les offres d\'emploi. Veuillez réessayer.')
        );
      })
    );
  }

  /**
   * Récupérer les dernières offres d'emploi (page 0, sans filtre)
   */
  getLatestJobs(): Observable<JobSearchResult> {
    return this.searchJobs({ title: '', location: '', page: 0 });
  }

  /**
   * Récupérer les détails d'un job par ID
   */
  getJobById(id: string): Observable<JobOffer> {
    return this.http.get<TheMuseJob>(`${this.baseUrl}/${id}`).pipe(
      map((job: TheMuseJob) => this.mapToJobOffer(job)),
      catchError((error: { message?: string }) => {
        return throwError(() => new Error('Impossible de récupérer les détails de l\'offre.'));
      })
    );
  }

  /**
   * Mapper la réponse The Muse vers notre modèle JobOffer
   */
  private mapToJobOffer(job: TheMuseJob): JobOffer {
    return {
      id: job.id?.toString() || '',
      title: job.name || '',
      company: job.company?.name || 'Non spécifié',
      location: job.locations?.map((l: { name: string }) => l.name).join(', ') || 'Non spécifié',
      publicationDate: job.publication_date || '',
      description: this.stripHtml(job.contents || ''),
      url: job.refs?.landing_page || '',
      category: job.categories?.map((c: { name: string }) => c.name).join(', ') || '',
      apiSource: 'themuse'
    };
  }

  /**
   * Retirer les balises HTML de la description
   */
  private stripHtml(html: string): string {
    const tmp = html.replace(/<[^>]*>/g, ' ');
    return tmp.replace(/\s+/g, ' ').trim();
  }
}

// ---- Interfaces internes pour la réponse The Muse ----

interface TheMuseResponse {
  page: number;
  page_count: number;
  items_per_page: number;
  total: number;
  results: TheMuseJob[];
}

interface TheMuseJob {
  id: number;
  name: string;
  contents: string;
  publication_date: string;
  locations: { name: string }[];
  categories: { name: string }[];
  levels: { name: string }[];
  company: { name: string };
  refs: { landing_page: string };
}
