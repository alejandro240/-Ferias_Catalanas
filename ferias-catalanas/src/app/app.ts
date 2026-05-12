import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Encabezado } from './view/layout/encabezado/encabezado';

@Component({
  selector: 'app-root',
  imports: [Encabezado, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// Layout raiz: encabezado + paginas enrutadas.
export class App {}
