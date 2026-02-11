import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'status',
  standalone: true,
})
export class StatusPipe implements PipeTransform {
  transform(watched: boolean): string {
    return watched ? 'просмотрен' : 'не просмотрен';
  }
}
