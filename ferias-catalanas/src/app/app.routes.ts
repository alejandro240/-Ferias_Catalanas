import { Routes } from '@angular/router';

import { Favoritas } from './view/pages/favoritas/favoritas';
import { Inicio } from './view/pages/inicio/inicio';
import { PageNotFound } from './view/pages/page-not-found/page-not-found';

export const routes: Routes = [
	// Paginas principales y ruta de respaldo.
	{ path: 'inicio', component: Inicio },
	{ path: 'favoritas', component: Favoritas },
	{ path: '', redirectTo: 'inicio', pathMatch: 'full' },
	{ path: '**', component: PageNotFound }
];
