import { bootstrapApplication } from '@angular/platform-browser';
import { inject } from '@vercel/analytics';
import { AppComponent } from './app/app.component';

inject();

bootstrapApplication(AppComponent).catch(console.error);
