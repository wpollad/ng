import { Component, EventEmitter, Output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DebounceDirective } from '../../shared/directives/debounce.directive';
import { WatchlistService } from '../watchlist.service';
import { Movie } from '../movie.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, DebounceDirective],
  templateUrl: './search.component.html',
})
export class SearchComponent {
  public watchlist = inject(WatchlistService);

  @Output() movieSelected = new EventEmitter<Movie>();

  searchResults = signal<Movie[]>([]);
  isLoading = false;
  isPerformed = false;

  search(query: string) {
    const q = query.trim();
    if (!q) return;

    this.isPerformed = true;
    this.isLoading = true;

    this.watchlist.searchMovies(q).subscribe((results) => {
      this.searchResults.set(results);
      this.isLoading = false;
    });
  }

  clear(input: HTMLInputElement) {
    input.value = '';
    this.searchResults.set([]);
    this.isPerformed = false;
    this.isLoading = false;
  }

  select(movie: Movie) {
    this.movieSelected.emit(movie);
  }
}
