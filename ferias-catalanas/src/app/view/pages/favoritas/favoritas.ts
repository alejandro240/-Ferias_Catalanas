import { Component } from '@angular/core';

import { CATALAN_FAIRS } from '../../../model/fairs';

@Component({
  selector: 'app-favoritas',
  imports: [],
  templateUrl: './favoritas.html',
  styleUrl: './favoritas.css',
})
export class Favoritas {
  public ferias: any[] = CATALAN_FAIRS;
  private _idsFavoritas: string[] = [];

  constructor() {
    this.cargarFavoritas();
  }

  get feriasFavoritas(): any[] {
    return this.ferias.filter((feria) => this.esFavoritaId(feria.activityId));
  }

  private esFavoritaId(activityId: string): boolean {
    for (let i = 0; i < this._idsFavoritas.length; i++) {
      if (this._idsFavoritas[i] === activityId) {
        return true;
      }
    }
    return false;
  }

  public cargarFavoritas(): void {
    const tmp = localStorage.getItem('FERIAS_FAVORITAS');
    if (tmp != null) {
      this._idsFavoritas = JSON.parse(tmp);
    }
  }

  public borrarFavoritas(): void {
    localStorage.removeItem('FERIAS_FAVORITAS');
    this._idsFavoritas = [];
  }
}
