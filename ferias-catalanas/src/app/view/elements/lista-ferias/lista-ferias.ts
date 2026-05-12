import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';

@Component({
  selector: 'app-lista-ferias',
  imports: [],
  templateUrl: './lista-ferias.html',
  styleUrl: './lista-ferias.css',
})
export class ListaFerias {
  // Entradas recibidas desde la pagina padre.
  public ferias: InputSignal<any[]> = input<any[]>([]);
  public comarca: InputSignal<string> = input<string>('');
  public favoritas: InputSignal<string[]> = input<string[]>([]);
  // Emite un id para alternar favorita.
  public alternarFavorita: OutputEmitterRef<string> = output();

  public get feriasFiltradas(): any[] {
    // Filtra ferias por comarca.
    const comarca = this.comarca();
    if (!comarca) {
      return [];
    }
    if (comarca === 'TODAS') {
      return this.ferias();
    }
    return this.ferias().filter((feria) => feria.regionName === comarca);
  }

  public get etiquetaComarca(): string {
    // Etiqueta amigable para el filtro actual.
    const comarca = this.comarca();
    return comarca === 'TODAS' ? 'Todas las comarcas' : comarca;
  }

  public esFavorita(feria: any): boolean {
    // Comprueba si el id esta en favoritas.
    const ids = this.favoritas();
    for (let i = 0; i < ids.length; i++) {
      if (ids[i] === feria.activityId) {
        return true;
      }
    }
    return false;
  }

  public onAlternarFavorita(activityId: string): void {
    // Notifica al padre para alternar favorita.
    this.alternarFavorita.emit(activityId);
  }
}
