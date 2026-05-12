import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';

@Component({
  selector: 'app-lista-comarcas',
  imports: [],
  templateUrl: './lista-comarcas.html',
  styleUrl: './lista-comarcas.css',
})
export class ListaComarcas {
  // Comarcas recibidas desde el componente padre.
  public comarcas: InputSignal<string[]> = input<string[]>([]);
  // Emite la comarca seleccionada al padre.
  public seleccionar: OutputEmitterRef<string> = output();

  public onSeleccionarComarca(comarca: string): void {
    // Notifica la seleccion al padre.
    this.seleccionar.emit(comarca);
  }

  public onMostrarTodas(): void {
    // Valor especial para mostrar todas las comarcas.
    this.seleccionar.emit('TODAS');
  }
}
