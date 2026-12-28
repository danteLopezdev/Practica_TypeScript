class Contador {
  private valor = 0;

  incrementar(): void { this.valor++; }
  reiniciar(): void { this.valor = 0; }
  obtenerValor(): number { return this.valor; }
}

console.log("--- 2 ---");
const contador = new Contador();
contador.incrementar();
contador.incrementar();
console.log(contador.obtenerValor()); 