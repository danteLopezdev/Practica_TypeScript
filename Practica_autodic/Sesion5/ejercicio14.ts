/* ============================================================
 * 4. Máquina de estados de un pedido
 * ============================================================ */
type Base = { id: number; total: number };
type DatosPago = { transaccionId: string };
type DatosEnvio = { guia: string };

type Creado = Base & { estado: "creado" };
type Pagado = Base & DatosPago & { estado: "pagado" };
type Enviado = Base & DatosPago & DatosEnvio & { estado: "enviado" };
type Entregado = Base & DatosPago & DatosEnvio & { estado: "entregado"; recibidoPor: string };
type Cancelado = Base & { estado: "cancelado"; motivo: string; reembolsar: boolean };
type Pedido = Creado | Pagado | Enviado | Entregado | Cancelado;

const pagar = (p: Creado, transaccionId: string): Pagado =>
  ({ ...p, estado: "pagado", transaccionId });

const enviar = (p: Pagado, guia: string): Enviado => ({ ...p, estado: "enviado", guia });

const entregar = (p: Enviado, recibidoPor: string): Entregado =>
  ({ ...p, estado: "entregado", recibidoPor });

// Decisión propia: solo se cancela antes del envío
const cancelar = ({ id, total, estado }: Creado | Pagado, motivo: string): Cancelado =>
  ({ id, total, estado: "cancelado", motivo, reembolsar: estado === "pagado" });

function describirPedido(p: Pedido): string {
  switch (p.estado) {
    case "creado":
      return "Pendiente de pago";
    case "pagado":
      return `Pagado (${p.transaccionId})`;
    case "enviado":
      return `En camino, guía ${p.guia}`;
    case "entregado":
      return `Recibido por ${p.recibidoPor}`;
    case "cancelado":
      return `Cancelado: ${p.motivo}${p.reembolsar ? " (reembolsar)" : ""}`;
    default:
      return assertNever(p);
  }
}

{
  console.log("\n--- 4 ---");
  const creado: Creado = { id: 1, total: 100, estado: "creado" };
  const pagado = pagar(creado, "TX-1");
  const entregado = entregar(enviar(pagado, "G-9"), "Luis");
  console.log([creado, pagado, entregado, cancelar(pagado, "sin stock")].map(describirPedido));

  const comprobaciones = () => {
    // @ts-expect-error: no se envía sin pagar
    enviar(creado, "G-1");
    // @ts-expect-error: no se cancela un pedido entregado
    cancelar(entregado, "tarde");
  };
}