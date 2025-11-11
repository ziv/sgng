import {computed, effect, Injectable, signal} from '@angular/core';

export type AppSettingsStruct = {
  url: string;
  accessToken: string;
  limitResults: number;
  debounceTime: number;
};

@Injectable({providedIn: 'root'})
export class AppSettings {
  readonly settings = signal<AppSettingsStruct>({
    url: '',
    accessToken: '',
    limitResults: 10,
    debounceTime: 300,
  });

  /**
   * Indicates whether the settings are properly configured.
   */
  readonly ok = computed(() =>
    this.settings().url !== '' && this.settings().accessToken !== '' && this.settings().limitResults > 0
  );

  constructor() {
    // read from local storage
    const raw = localStorage.getItem('config');
    if (!raw) {
      return;
    }
    try {
      const {
        accessToken = '',
        url = '',
        limitResults = 10,
        debounceTime = 300
      } = JSON.parse(raw) as AppSettingsStruct ?? {};
      this.settings.set({
        accessToken,
        url,
        limitResults,
        debounceTime,
      });
    } catch {
      // ignore
    }

    // save to local storage on changes
    effect(() => {
      localStorage.setItem('config', JSON.stringify(this.settings()));
    });
  }
}
