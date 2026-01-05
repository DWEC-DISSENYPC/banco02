export class Cliente { // para que se pueda importar desde otros sitios
  constructor( // crea un constructor que define los atributos de Cliente
    public nombre: string,
    public saldo: number
  ) {}
}
