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
  // Feria seleccionada para ver detalles.
  public feriaDetalle: any | null = null;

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

  public onQuitarFavorita(activityId: string): void {
    // Quita una feria de favoritas.
    this._idsFavoritas = this._idsFavoritas.filter((id) => id !== activityId);
    localStorage.setItem('FERIAS_FAVORITAS', JSON.stringify(this._idsFavoritas));

    if (this.feriaDetalle && this.feriaDetalle.activityId === activityId) {
      this.feriaDetalle = null;
    }
  }

  public onVerDetalle(feria: any): void {
    // Muestra detalles de la feria seleccionada.
    this.feriaDetalle = feria;
  }

  public cerrarDetalle(): void {
    // Oculta el panel de detalles.
    this.feriaDetalle = null;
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
}
