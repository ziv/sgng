import {Component, effect, inject, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {debounceTime, distinctUntilChanged, filter, map} from 'rxjs';
import {SearchResult, SourceGraphClient} from 'source-graph-stream-client';
import {AppSettings} from '../app-settings';
import {Search} from './search';
import {Content} from './results/content';
import {Path} from './results/path';
import {Repository} from './results/repository';

@Component({
  selector: 'app-main',
  imports: [
    RouterLink,
    Search,
    Content,
    Path,
    Repository,
  ],
  styles: `
    :host {
      display: block;
      margin: 0;
      padding: 0;
    }

    app-search {
      margin-top: 1em;
    }

    section.loader {
      text-align: center;
      height: 3em;
      line-height: 3em;
    }

    div.item {
      margin-bottom: 2em;
    }
  `,
  template: `
    <section>
      <button routerLink="/settings">Settings</button>
      <button routerLink="/about">About</button>
    </section>

    <app-search/>

    <section class="loader">
      @if (loading()) {
        <div class="loading"></div>
      }
    </section>

    <section>
      @for (result of results(); track $index) {
        <div class="item">
          @switch (result.type) {
            @case ('repo') {
              <app-repository [result]="result"/>
            }
            @case ('content') {
              <app-content [result]="result"/>
            }
            @case ('path') {
              <app-path [result]="result"/>
            }
          }
        </div>
      }
    </section>
  `,
})
export default class Main {
  private readonly settings = inject(AppSettings);

  // Takes the query param 'q' from the URL and makes it available as a signal
  // with debounce and distinctUntilChanged
  protected readonly query = toSignal<string>(inject(ActivatedRoute).queryParams.pipe(
    map(p => p['q']),
    filter(Boolean),
    debounceTime(this.settings.settings().debounceTime),
    distinctUntilChanged(),
  ));

  // Holds the search results
  protected readonly results = signal<SearchResult[]>([]);

  // Indicates if a search and streaming results is in progress
  protected readonly loading = signal<boolean>(false);

  constructor() {
    effect(async () => {
      if (!this.settings.ok()) {
        console.warn('Settings not ready, skipping search');
        return;
      }
      const settings = this.settings.settings();
      const query = this.query();
      if (!query) {
        // empty query, skipping search
        return;
      }

      this.loading.set(true);
      const client = new SourceGraphClient({
        url: settings.url,
        accessToken: settings.accessToken,
      });

      this.results.set([]);
      for await (const res of client.search(query, {displayLimit: settings.limitResults})) {
        this.results.update(r => [...r, res]);
      }
      this.loading.set(false);
    });
  }
}
