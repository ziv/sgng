import {Component, computed, input} from '@angular/core';
import {RepoSearchResult} from 'source-graph-stream-client';
import {Tag} from '../../utils/tag';
import {Highlight} from '../../utils/highlight';

@Component({
  selector: 'app-repository',
  imports: [
    Tag,
    Highlight
  ],
  template: `
    <app-tag>R</app-tag>
    <a [href]="url()" [innerHTML]="result().repository | highlight"></a>
  `,
  styles: `
    :host {
      display: flex;
      gap: 0.5em;
    }
  `,
})
export class Repository {
  readonly result = input.required<RepoSearchResult>();
  protected readonly url = computed(() => `https://${this.result().repository}`);
}
