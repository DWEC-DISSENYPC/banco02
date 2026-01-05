import { Component } from '@angular/core';
// Importamos Component para poder crear un componente Angular

import { Cliente } from './Cliente';
// Importamos la clase Cliente para crear el array de clientes

import { MovimientosComponent } from './movimientos/movimientos.component';
// Importamos el componente hijo para poder usarlo en la plantilla del padre


@Component({
  selector: 'app-root', 
  // Nombre de la etiqueta HTML principal de la aplicación

  standalone: true, 
  // Indica que este componente no pertenece a ningún módulo

  templateUrl: './app.component.html', 
  // Archivo HTML asociado a este componente

  styleUrls: ['./app.component.css'], 
  // Archivo CSS asociado a este componente

  imports: [MovimientosComponent] 
  // Importamos el componente hijo para poder usar <app-movimientos> en el HTML del padre
})
export class AppComponent {
  // Clase principal de la aplicación


  public title: string = 'Banco (2)';
  // Título que se mostrará en la vista


  public clientes: Cliente[] = [
    new Cliente('Ana', 20000),   // Primer cliente
    new Cliente('Juan', 10000),   // Segundo cliente
    new Cliente('Antonio', 200) // Para probar lo del saldo en rojo....
  ];
  // Array de clientes que se enviará al componente hijo


  public saldoBanco: number = 0;
  // Saldo total del banco, se calculará automáticamente


  constructor() {
    this.recalcularSaldoInicial();
    // Al iniciar el componente, calculamos el saldo total del banco
  }


  private recalcularSaldoInicial(): void {
    // Calcula la suma de todos los saldos de los clientes

    this.saldoBanco = this.clientes
      .map(c => c.saldo) 
      // Extrae solo los saldos de cada cliente → [20000, 10000]

      .reduce((acc, saldo) => acc + saldo, 0);
      // Suma todos los saldos → 30000
  }


  recalcularSaldo(cantidad: number): void {
    // Método que recibe la variación del saldo desde el hijo

    this.saldoBanco += cantidad;
    // Actualiza el saldo total del banco sumando o restando la cantidad recibida
  }
}

