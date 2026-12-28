class Producto {
  private _precio = 0;

  constructor(public nombre: string, precio: number) {
    this.precio = precio; // pasa por el setter, así también se valida al crear
  }

  get precio(): number { return this._precio; }

  set precio(nuevo: number) {
    if (!Number.isFinite(nuevo) || nuevo < 0) {
      throw new RangeError(`Precio inválido: ${nuevo}`);
    }
    this._precio = nuevo;
  }
}

console.log("--- 3 ---");
const teclado = new Producto("Teclado", 120);
teclado.precio = 100;
try {
  teclado.precio = -5;
} catch (e) {
  console.log((e as Error).message);
}
console.log(teclado.precio); // 100