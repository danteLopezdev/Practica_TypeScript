export {};

// ───────── 6. Cuenta bancaria ─────────
interface Movimiento {
  readonly tipo: "depósito" | "retiro";
  readonly monto: number;
  readonly fecha: string;
}

class CuentaBancaria {
  // Se guarda en céntimos para evitar errores de decimales (0.1 + 0.2)
  private saldoCentimos = 0;
  private movimientos: Movimiento[] = [];

  get saldo(): number { return this.saldoCentimos / 100; }

  depositar(monto: number): void {
    this.saldoCentimos += this.aCentimos(monto);
    this.registrar("depósito", monto);
  }

  retirar(monto: number): void {
    const centimos = this.aCentimos(monto);
    if (centimos > this.saldoCentimos) throw new Error("Saldo insuficiente");
    this.saldoCentimos -= centimos;
    this.registrar("retiro", monto);
  }

  // Devuelve copias: modificar el resultado no altera la cuenta
  historial(): Movimiento[] {
    return this.movimientos.map((m) => ({ ...m }));
  }

  private aCentimos(monto: number): number {
    const centimos = Math.round(monto * 100);
    if (!Number.isFinite(monto) || centimos <= 0 || Math.abs(monto * 100 - centimos) > 1e-6) {
      throw new RangeError(`Monto inválido: ${monto}`);
    }
    return centimos;
  }

  private registrar(tipo: Movimiento["tipo"], monto: number): void {
    this.movimientos.push({ tipo, monto, fecha: new Date().toISOString() });
  }
}

console.log("--- 6 ---");
const cuenta = new CuentaBancaria();
cuenta.depositar(500);
cuenta.retirar(120.5);
for (const monto of [-10, 1000]) {
  try { cuenta.retirar(monto); } catch (e) { console.log((e as Error).message); }
}
cuenta.historial().pop(); // solo afecta a la copia
console.log(cuenta.saldo, cuenta.historial().length); // 379.5 2
