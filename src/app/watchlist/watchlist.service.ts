import { Injectable, signal, inject, effect, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Movie } from './movie.model';

interface OmdbSearchResponse {
  Search?: {
    imdbID: string;
    Title: string;
    Year: string;
  }[];
}

@Injectable({
  providedIn: 'root',
})
export class WatchlistService {
  private http = inject(HttpClient);

  movies = signal<Movie[]>([]);

  filter = signal<'all' | 'active' | 'watched'>('all');

  add(movie: Movie) {
    this.movies.update((list) => [...list, movie]);
  }

  isInWatchlist(id: string) {
    return this.movies().some((m) => m.id === id);
  }

  remove(id: string) {
    this.movies.update((list) => list.filter((movie) => movie.id !== id));
  }

  toggleWatched(id: string) {
    this.movies.update((list) => {
      return list.map((movie) => {
        if (movie.id === id) {
          return { ...movie, watched: !movie.watched };
        }
        return movie;
      });
    });
  }

  filteredMovies = computed(() => {
    const currentFilter = this.filter();
    const list = this.movies();

    if (currentFilter === 'active') {
      return list.filter((movie) => !movie.watched);
    }

    if (currentFilter === 'watched') {
      return list.filter((movie) => movie.watched);
    }

    return list;
  });

  constructor() {
    const stored = localStorage.getItem('watchlist');

    if (stored) {
      this.movies.set(JSON.parse(stored));
    }

    effect(() => {
      localStorage.setItem('watchlist', JSON.stringify(this.movies()));
    });
  }

  searchMovies(query: string): Observable<Movie[]> {
    return this.http
      .get<OmdbSearchResponse>(
        `https://www.omdbapi.com/?s=${query}&apikey=663abf77`,
      )
      .pipe(
        map((response) => {
          if (!response.Search) return [];

          return response.Search.map(
            (item): Movie => ({
              id: item.imdbID,
              title: item.Title,
              year: Number(item.Year),
              watched: false,
            }),
          );
        }),
      );
  }
}
