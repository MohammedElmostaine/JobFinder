export interface JobOffer {
  id: string;
  title: string;
  company: string;
  location: string;
  publicationDate: string;
  description: string;
  url: string;
  salary?: string;
  category?: string;
  apiSource: string;
}

export interface JobSearchParams {
  title: string;
  location: string;
  page: number;
  category?: string;
}

export interface JobSearchResult {
  jobs: JobOffer[];
  totalResults: number;
  currentPage: number;
  totalPages: number;
}
