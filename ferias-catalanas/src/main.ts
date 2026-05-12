import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Inicia el componente raiz con la configuracion de rutas.
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
