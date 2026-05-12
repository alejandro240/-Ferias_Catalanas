import { Component } from '@angular/core';

import { CATALAN_FAIRS } from '../../../model/fairs';

@Component({
  selector: 'app-favoritas',
  imports: [],
  templateUrl: './favoritas.html',
  styleUrl: './favoritas.css',
})
export class Favoritas {
  // Listado completo de ferias para filtrar.
  public ferias: any[] = CATALAN_FAIRS;
  // Ids de favoritas guardadas en LocalStorage.
  private _idsFavoritas: string[] = [];

  constructor() {
    // Carga favoritas al iniciar.
    this.cargarFavoritas();
  }

  get feriasFavoritas(): any[] {
    // Solo ferias marcadas como favoritas.
    return this.ferias.filter((feria) => this.esFavoritaId(feria.activityId));
  }

  private esFavoritaId(activityId: string): boolean {
    // Busqueda lineal por id.
    for (let i = 0; i < this._idsFavoritas.length; i++) {
      if (this._idsFavoritas[i] === activityId) {
        return true;
      }
    }
    return false;
  }

  public cargarFavoritas(): void {
    // Restaura favoritas desde LocalStorage.
    const tmp = localStorage.getItem('FERIAS_FAVORITAS');
    if (tmp != null) {
      this._idsFavoritas = JSON.parse(tmp);
    }
  }

  public borrarFavoritas(): void {
    // Borra favoritas.
    localStorage.removeItem('FERIAS_FAVORITAS');
    this._idsFavoritas = [];
  }
}
