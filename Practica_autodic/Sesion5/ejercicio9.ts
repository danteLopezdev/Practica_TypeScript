/* ============================================================
 * 9. Sistema de pagos
 * ============================================================ */
interface PagoBase {
  id: number;
  monto: number; // en soles
}

interface Tarjeta extends PagoBase {
  metodo: "tarjeta";
  ultimos4: string;
}

interface Yape extends PagoBase {
  metodo: "yape";
  celular: string;
}

interface Efectivo extends PagoBase {
  metodo: "efectivo";
  recibido: number;
}

type Pago = Tarjeta | Yape | Efectivo;

// Comisiones inventadas para el ejercicio:
// tarjeta 3.5 %; yape gratis hasta S/500 y 1 % sobre el exceso; efectivo S/0.50
function comision(pago: Pago): number {
  switch (pago.metodo) {
    case "tarjeta":
      return pago.monto * 0.035;
    case "yape":
      return Math.max(0, pago.monto - 500) * 0.01;
    case "efectivo":
      return 0.5;
    default:
      return assertNever(pago);
  }
}

function totalPorMetodo(
  pagos: readonly Pago[],
  valor: (p: Pago) => number = (p) => p.monto,
): Record<Pago["metodo"], number> {
  const totales: Record<Pago["metodo"], number> = { tarjeta: 0, yape: 0, efectivo: 0 };
  for (const pago of pagos) totales[pago.metodo] += valor(pago);
  return totales;
}

{
  console.log("\n--- 9 ---");
  const pagos: Pago[] = [
    { id: 1, metodo: "tarjeta", monto: 200, ultimos4: "4242" },
    { id: 2, metodo: "yape", monto: 800, celular: "999999999" },
    { id: 3, metodo: "efectivo", monto: 50, recibido: 100 },
    { id: 4, metodo: "tarjeta", monto: 100, ultimos4: "1111" },
  ];
  console.log("Montos:", totalPorMetodo(pagos));
  console.log("Comisiones:", totalPorMetodo(pagos, comision));
}
