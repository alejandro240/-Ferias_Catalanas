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
  // Listado completo de ferias.
  public ferias: any[] = CATALAN_FAIRS;
  // Comarca seleccionada para filtrar la lista.
  public comarcaSeleccionada: string = '';
  // Feria seleccionada para ver detalles.
  public feriaDetalle: any | null = null;

  // Cache de comarcas unicas para el selector.
  private _comarcas: string[] = this.obtenerComarcasUnicas();
  // Ids de favoritas guardadas en LocalStorage.
  private _idsFavoritas: string[] = [];

  constructor() {
    // Carga favoritas al iniciar.
    this.cargarFavoritas();
  }

  get comarcas(): string[] {
    return this._comarcas;
  }

  get idsFavoritas(): string[] {
    return this._idsFavoritas;
  }

  public onSeleccionarComarca(comarca: string): void {
    // Actualiza el filtro actual.
    this.comarcaSeleccionada = comarca;
  }

  public onAlternarFavorita(activityId: string): void {
    // Agrega o quita un id de favoritas.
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

  public onVerDetalle(feria: any): void {
    // Muestra detalles de la feria seleccionada.
    this.feriaDetalle = feria;
  }

  public cerrarDetalle(): void {
    // Oculta el panel de detalles.
    this.feriaDetalle = null;
  }

  public guardarFavoritas(): void {
    // Guarda favoritas.
    localStorage.setItem('FERIAS_FAVORITAS', JSON.stringify(this._idsFavoritas));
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

  public detallesDeFeria(feria: any): { key: string; value: string }[] {
    // Convierte el objeto en pares etiqueta-valor para la vista.
    const campos: { key: string; label: string }[] = [
      { key: 'activityName', label: 'Feria' },
      { key: 'regionName', label: 'Comarca' },
      { key: 'municipalityName', label: 'Poblacion' },
      { key: 'date', label: 'Fecha' },
      { key: 'location', label: 'Lugar' },
      { key: 'fieldName', label: 'Ambito' },
      { key: 'sectorName', label: 'Sector' },
      { key: 'products', label: 'Productos' },
      { key: 'periodicityName', label: 'Periodicidad' },
      { key: 'firstYear', label: 'Anio inicio' },
      { key: 'organizerName', label: 'Organizador' },
      { key: 'organizerAddress', label: 'Direccion' },
      { key: 'organizerPhone', label: 'Telefono' },
      { key: 'organizerFax', label: 'Fax' },
      { key: 'email', label: 'Email' },
      { key: 'web', label: 'Web' },
      { key: 'nexhibitors', label: 'Expositores' },
      { key: 'nvisitors', label: 'Visitantes' },
      { key: 'surface', label: 'Superficie' },
      { key: 'iniDate', label: 'Fecha inicio' },
      { key: 'endDate', label: 'Fecha fin' }
    ];

    const detalles: { key: string; value: string }[] = [];
    for (const campo of campos) {
      const value = this.formatearValor(feria[campo.key]);
      if (value !== '') {
        detalles.push({ key: campo.label, value });
      }
    }

    return detalles;
  }

  private formatearValor(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    if (Array.isArray(value)) {
      return value.length ? JSON.stringify(value) : '';
    }
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return String(value);
  }

  private obtenerComarcasUnicas(): string[] {
    // Genera una lista unica de comarcas desde las ferias.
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
