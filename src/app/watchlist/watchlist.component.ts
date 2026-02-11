import { Movie } from './movie.model';
import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { WatchlistService } from './watchlist.service';
import { FormsModule } from '@angular/forms';
import { SearchComponent } from './search/search.component';
import { StatusPipe } from './status.pipe';

@Component({
  selector: 'app-watchlist',
  imports: [CommonModule, FormsModule, SearchComponent, StatusPipe],
  templateUrl: './watchlist.component.html',
  styleUrl: './watchlist.component.scss',
})
export class WatchlistComponent {
  watchlist = inject(WatchlistService);

  newTitle = '';

  searchResults = signal<Movie[]>([]);

  isPerformed = false;
  isLoading = false;

  search(query: string) {
    console.log(query);

    const q = query.trim();
    if (!q) return;

    this.isPerformed = true;
    this.isLoading = true;

    this.watchlist.searchMovies(q).subscribe({
      next: (results) => {
        this.searchResults.set(results);
        this.isLoading = false;
      },
      error: () => {
        this.searchResults.set([]);
        this.isLoading = false;
      },
    });
  }
}
