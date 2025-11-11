import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideHttpClient, withFetch} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
    provideRouter([
      {
        path: '',
        loadComponent: () => import('./main/main')
      },
      {
        path: 'settings',
        loadComponent: () => import('./settings/settings')
      },
      {
        path: 'about',
        loadComponent: () => import('./about/about')
      }
    ])
  ]
};
