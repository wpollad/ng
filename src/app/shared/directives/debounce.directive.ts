import {
  Directive,
  ElementRef,
  EventEmitter,
  Output,
  OnDestroy,
  Input,
  inject,
} from '@angular/core';

import { fromEvent, Subject } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  map,
  takeUntil,
} from 'rxjs/operators';

@Directive({
  selector: '[appDebounce]',
  standalone: true,
})
export class DebounceDirective implements OnDestroy {
  @Input() debounceTime = 400;
  @Output() appDebounce = new EventEmitter<string>();

  private destroy$ = new Subject<void>();

  private el = inject(ElementRef<HTMLInputElement>);

  constructor() {
    fromEvent<Event>(this.el.nativeElement, 'input')
      .pipe(
        map((event: Event) => {
          const input = event.target as HTMLInputElement;
          return input.value;
        }),
        debounceTime(this.debounceTime),
        distinctUntilChanged(),
        takeUntil(this.destroy$),
      )
      .subscribe((value) => this.appDebounce.emit(value));
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
