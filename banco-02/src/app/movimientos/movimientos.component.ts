import { Component, Input, Output, EventEmitter } from '@angular/core'; 
// Importamos las herramientas básicas para crear un componente y comunicarlo con el padre

import { CommonModule } from '@angular/common'; 
// CommonModule es necesario para usar *ngFor, *ngIf y otras directivas básicas

import { Cliente } from '../Cliente'; 
// Importamos la clase Cliente para poder tipar correctamente el array recibido


@Component({ 
  // Decorador que convierte esta clase en un componente Angular

  selector: 'app-movimientos', 
  // Nombre de la etiqueta HTML que representará este componente

  standalone: true, 
  // Indica que este componente no pertenece a ningún módulo y puede importarse directamente

  templateUrl: './movimientos.component.html', 
  // Archivo HTML donde estará la plantilla del componente

  styleUrls: ['./movimientos.component.css'], 
  // Archivo CSS con los estilos específicos del componente

  imports: [CommonModule] 
  // Importamos CommonModule para poder usar directivas como *ngFor en la plantilla
})
export class MovimientosComponent { 
  // Clase del componente, donde definimos propiedades y métodos


  @Input() arrayClientes: Cliente[] = []; 
  // Recibe desde el componente padre un array de objetos Cliente


  @Output() recalcularSaldo = new EventEmitter<number>(); 
  // Evento que enviará al padre la variación del saldo (positiva o negativa)


  operacion(indice: number, cantidad: number): void { 
    // Método que se ejecuta al pulsar un botón de operación (ingresar o extraer)

    this.arrayClientes[indice].saldo += cantidad; 
    // Modifica el saldo del cliente seleccionado sumando o restando la cantidad

    this.recalcularSaldo.emit(cantidad); 
    // Envía al padre la cantidad modificada para que actualice el saldo total del banco
  }
}

