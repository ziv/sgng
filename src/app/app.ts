import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  styles: `
    :host {
      display: block;
      margin: 1em 1.5em 1em 1em;
    }
  `,
  template: '<router-outlet />',
})
export class App {
}
