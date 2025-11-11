import {Component, inject} from '@angular/core';
import {Field, form} from '@angular/forms/signals';
import {AppSettings} from '../app-settings';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-settings',
  imports: [
    Field,
    RouterLink,
  ],
  styles: `
    form {
      display: flex;
      flex-direction: column;
      gap: 1em;
      margin: 1em 0;
    }

    label {
      display: flex;
      flex-direction: column;
    }

    input {
      line-height: 2em;
    }
  `,
  template: `
    <h1>Settings</h1>
    <form>
      <h2>SourceGraph</h2>
      <section>
        <label>
          <span>SourceGraph URL:</span>
          <input type="text" [field]="frm.url"/>
        </label>
      </section>
      <section>
        <label>
          <span>Access Token:</span>
          <input type="text" [field]="frm.accessToken"/>
        </label>
      </section>
      <h2>SearchOptions</h2>
      <section>
        <label>
          <span>LimitResults:</span>
          <input type="number" [field]="frm.limitResults"/>
        </label>
      </section>
      <h2>UI Options</h2>
      <section>
        <label>
          <span>Debounce Time:</span>
          <input type="number" [field]="frm.debounceTime"/>
        </label>
      </section>
    </form>
    <button routerLink="/">Back</button>
  `,

})
export default class Settings {
  service = inject(AppSettings);

  // the form create 2 way binding with the service settings
  // see effects in app-settings.ts
  frm = form(this.service.settings);
}
