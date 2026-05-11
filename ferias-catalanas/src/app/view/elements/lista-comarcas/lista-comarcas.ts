import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';

@Component({
  selector: 'app-lista-comarcas',
  imports: [],
  templateUrl: './lista-comarcas.html',
  styleUrl: './lista-comarcas.css',
})
export class ListaComarcas {
  public comarcas: InputSignal<string[]> = input<string[]>([]);
  public seleccionar: OutputEmitterRef<string> = output();

  public onSeleccionarComarca(comarca: string): void {
    this.seleccionar.emit(comarca);
  }

  public onMostrarTodas(): void {
    this.seleccionar.emit('TODAS');
  }
}
