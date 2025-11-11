import {Component, ElementRef, inject} from '@angular/core';

function textToColors(text: string): [string, string] {
  // simple hash function
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  // generate colors
  const fg = `hsl(${(hash + 180) % 360}, 70%, 30%)`;
  const bg = `hsl(${hash % 360}, 70%, 80%)`;
  return [fg, bg];
}

@Component({
  selector: 'app-tag',
  host: {
    '[style]': 'style()',
    class: 'tag',
  },
  styles: `
    :host {
      padding: .2em .5em;
      border-radius: .2em;
    }
  `,
  template: '<ng-content />'
})
export class Tag {
  protected readonly el = inject(ElementRef);

  protected style() {
    const inner = (this.el.nativeElement as HTMLElement).innerText ?? ''
    const [fg, bg] = textToColors(inner);
    return {
      'background-color': bg,
      'color': fg,
    };
  }
}
