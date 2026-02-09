import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from '../../angular-app/src/app/app.config';
import { App } from './app/app';
import { defineCustomElements } from '../../../../stencil-library/loader/index'; 

defineCustomElements()

bootstrapApplication(App, appConfig)
  .catch((err: Error) => console.error(err));