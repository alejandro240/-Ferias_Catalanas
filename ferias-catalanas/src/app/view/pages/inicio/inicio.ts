import { Component } from '@angular/core';

import { CATALAN_FAIRS } from '../../../model/fairs';
import { ListaComarcas } from '../../elements/lista-comarcas/lista-comarcas';
import { ListaFerias } from '../../elements/lista-ferias/lista-ferias';

@Component({
  selector: 'app-inicio',
  imports: [ListaComarcas, ListaFerias],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  public ferias: any[] = CATALAN_FAIRS;
  public comarcaSeleccionada: string = '';

  private _comarcas: string[] = this.obtenerComarcasUnicas();
  private _idsFavoritas: string[] = [];

  constructor() {
    this.cargarFavoritas();
  }

  get comarcas(): string[] {
    return this._comarcas;
  }

  get idsFavoritas(): string[] {
    return this._idsFavoritas;
  }

  public onSeleccionarComarca(comarca: string): void {
    this.comarcaSeleccionada = comarca;
  }

  public onAlternarFavorita(activityId: string): void {
    let existe = false;
    for (let i = 0; i < this._idsFavoritas.length; i++) {
      if (this._idsFavoritas[i] === activityId) {
        existe = true;
        break;
      }
    }

    if (!existe) {
      this._idsFavoritas.push(activityId);
    } else {
      this._idsFavoritas = this._idsFavoritas.filter((id) => id !== activityId);
    }

    this.guardarFavoritas();
  }

  public guardarFavoritas(): void {
    localStorage.setItem('FERIAS_FAVORITAS', JSON.stringify(this._idsFavoritas));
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

  private obtenerComarcasUnicas(): string[] {
    const regiones: string[] = [];
    for (let i = 0; i < this.ferias.length; i++) {
      const region = this.ferias[i].regionName;
      let repetida = false;
      for (let j = 0; j < regiones.length; j++) {
        if (regiones[j] === region) {
          repetida = true;
          break;
        }
      }
      if (!repetida) {
        regiones.push(region);
      }
    }
    return regiones;
  }
}
