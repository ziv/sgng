import {Component, computed, input} from '@angular/core';
import {PathSearchResult} from 'source-graph-stream-client';
import {Tag} from '../../utils/tag';

@Component({
  selector: 'app-path',
  imports: [
    Tag
  ],
  template: `
    <app-tag>P</app-tag>
    <app-tag>{{ org() }}</app-tag>
    <app-tag>{{ repo() }}</app-tag>
    <a [href]="url()">{{ result().path }}</a>
  `,
  styles: `
  :host {
    display: flex;
    gap: 0.5em;
  }
  `,
})
export class Path {
  readonly result = input.required<PathSearchResult>();

  protected readonly org = computed(() => this.result().repository.split('/')[1]);
  protected readonly repo = computed(() => this.result().repository.split('/')[2]);
  protected readonly url = computed(() => `https://${this.result().repository}/blob/${this.result().commit}/${this.result().path}`);
}
