import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Myapp } from './app/app';

bootstrapApplication(Myapp, appConfig)
  .catch((err) => console.error(err));
