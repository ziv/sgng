import {Component, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-search',
  styles: `
    :host {
      display: block;
    }

    input {
      width: 100%;
      height: 2em;
    }
  `,
  template: `
    <input #q
           type="text"
           placeholder="Search..."
           [value]="query"
           (keyup)="updateQuery(q.value)"/>
  `,
})
export class Search {
  // represent the current 'q' query parameter when loading the page, since it's not
  // expected to change without a full page reload, it is not reactive and can be read
  // directly from the snapshot
  protected readonly query = inject(ActivatedRoute).snapshot.queryParams['q'] ?? '';

  // used to update the query parameters
  private readonly router = inject(Router);

  // Update the 'q' query parameter in the URL without reloading the page
  // while merging with existing query parameters
  protected updateQuery(q: string) {
    return this.router.navigate([], {
      queryParams: {q},
      queryParamsHandling: 'merge',
    });
  }
}
