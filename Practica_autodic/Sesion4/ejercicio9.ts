interface MetodoPago {
  pagar(monto: number): string;
}

class Tarjeta implements MetodoPago {
  constructor(private ultimos4: string) {}
  pagar(monto: number) { return `S/ ${monto.toFixed(2)} con tarjeta ****${this.ultimos4}`; }
}

class Yape implements MetodoPago {
  constructor(private celular: string) {}
  pagar(monto: number) { return `S/ ${monto.toFixed(2)} por Yape desde ${this.celular}`; }
}

class Efectivo implements MetodoPago {
  pagar(monto: number) { return `S/ ${monto.toFixed(2)} en efectivo`; }
}

class Caja {
  cobrar(monto: number, metodo: MetodoPago): string {
    if (!Number.isFinite(monto) || monto <= 0) throw new RangeError("Monto inválido");
    return metodo.pagar(monto); // polimorfismo: no pregunta qué tipo es
  }
}

console.log("--- 9 ---");
const caja = new Caja();
[new Tarjeta("1234"), new Yape("999 888 777"), new Efectivo()]
  .forEach((m) => console.log(caja.cobrar(50, m)));
