import {inject, Pipe, PipeTransform} from '@angular/core';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';
import {ActivatedRoute} from '@angular/router';

@Pipe({
  name: 'highlight'
})
export class Highlight implements PipeTransform {
  private sanitize = inject(DomSanitizer);
  private active = inject(ActivatedRoute);

  transform(value: string): SafeHtml {
    const query = this.active.snapshot.queryParams['q'] ?? '';
    if (!query) {
      return this.sanitize.bypassSecurityTrustHtml(value);
    }
    const regex = new RegExp(`(${query})`, 'gi');
    const highlighted = value.replace(regex, '<span style="background-color: yellow;">$1</span>');
    return this.sanitize.bypassSecurityTrustHtml(highlighted);
  }
}
