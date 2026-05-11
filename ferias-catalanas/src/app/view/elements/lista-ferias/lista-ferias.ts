import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';

@Component({
  selector: 'app-lista-ferias',
  imports: [],
  templateUrl: './lista-ferias.html',
  styleUrl: './lista-ferias.css',
})
export class ListaFerias {
  public ferias: InputSignal<any[]> = input<any[]>([]);
  public comarca: InputSignal<string> = input<string>('');
  public favoritas: InputSignal<string[]> = input<string[]>([]);
  public alternarFavorita: OutputEmitterRef<string> = output();

  public get feriasFiltradas(): any[] {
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
    const comarca = this.comarca();
    return comarca === 'TODAS' ? 'Todas las comarcas' : comarca;
  }

  public esFavorita(feria: any): boolean {
    const ids = this.favoritas();
    for (let i = 0; i < ids.length; i++) {
      if (ids[i] === feria.activityId) {
        return true;
      }
    }
    return false;
  }

  public onAlternarFavorita(activityId: string): void {
    this.alternarFavorita.emit(activityId);
  }
}
