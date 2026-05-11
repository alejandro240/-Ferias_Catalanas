import { Routes } from '@angular/router';

import { Favoritas } from './view/pages/favoritas/favoritas';
import { Inicio } from './view/pages/inicio/inicio';

export const routes: Routes = [
	{ path: 'inicio', component: Inicio },
	{ path: 'favoritas', component: Favoritas },
	{ path: '', redirectTo: 'inicio', pathMatch: 'full' },
	{ path: '**', redirectTo: 'inicio' }
];
