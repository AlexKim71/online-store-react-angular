import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { API_BASE_URL } from './core/api/api.config';
import { demoRoleInterceptor } from './core/api/demo-role.interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([demoRoleInterceptor])),
    { provide: API_BASE_URL, useValue: 'http://127.0.0.1:4000/api' },
  ]
};
