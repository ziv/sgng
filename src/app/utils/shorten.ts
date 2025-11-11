import {inject, Pipe, PipeTransform} from '@angular/core';
import {ActivatedRoute} from '@angular/router';

@Pipe({
  name: 'shorten'
})
export class Shorten implements PipeTransform {
  private active = inject(ActivatedRoute);

  transform(value: string, maxLength: number): string {
    // search for query in value, case-insensitive
    // and shorten the string to maxLength around the query

    const query = this.active.snapshot.queryParams['q'] as string;

    // no need to shorten
    if (value.length <= maxLength || !query) {
      return value;
    }

    const lowerValue = value.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const index = lowerValue.indexOf(lowerQuery);

    // query not found, just return the first maxLength characters
    if (index === -1) {
      return value.substring(0, maxLength);
    }

    const start = Math.max(0, index - Math.floor((maxLength - query.length) / 2));
    const end = Math.min(value.length, start + maxLength);

    let shortened = value.substring(start, end);
    if (start > 0) {
      shortened = '...' + shortened;
    }
    if (end < value.length) {
      shortened = shortened + '...';
    }

    return shortened;
  }
}
