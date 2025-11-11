import {Component, computed, input} from '@angular/core';
import {ContentSearchResult} from 'source-graph-stream-client';
import {Shorten} from '../../utils/shorten';
import {Highlight} from '../../utils/highlight';
import {Tag} from '../../utils/tag';


@Component({
  selector: 'app-content',
  imports: [
    Shorten,
    Highlight,
    Tag
  ],
  template: `
    <section>
      <app-tag>C</app-tag>
      <app-tag>{{ org() }}</app-tag>
      <app-tag>{{ repo() }}</app-tag>
    </section>
    @for (line of result().lineMatches; track $index) {
      <div>
        <a [href]="url(line.lineNumber)" [innerHTML]="line.line | shorten:100 | highlight"></a>
      </div>
    }
  `,
  styles: `
    section {
      display: flex;
      gap: .5em;
    }
  `,
})
export class Content {
  readonly result = input.required<ContentSearchResult>();
  protected readonly org = computed(() => this.result().repository.split('/')[1]);
  protected readonly repo = computed(() => this.result().repository.split('/')[2]);


  protected url(n: number): string {
    return `https://${this.result().repository}/blob/${this.result().commit}/${this.result().path}#L${n}`;
  }
}
