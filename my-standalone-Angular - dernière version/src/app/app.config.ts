import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
// Angular animations
import { provideAnimations } from '@angular/platform-browser/animations';

// ngx-toastr
import { provideToastr } from 'ngx-toastr';
import {  appRoutes} from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';  
import { tokenInterceptor } from './services/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),  
provideRouter(appRoutes), 
provideHttpClient(withInterceptors([tokenInterceptor])) ,
     provideAnimations(), // required animations providers 
     provideToastr()// Toastr providers  
] 
};
