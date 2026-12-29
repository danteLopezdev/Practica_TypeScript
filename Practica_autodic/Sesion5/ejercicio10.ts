/* ============================================================
 * 10. Gestor de tickets
 * ============================================================ */
interface TicketBase {
  id: number;
  titulo: string;
  descripcion: string;
}

type Detalle =
  | { tipo: "bug"; severidad: "baja" | "media" | "alta" }
  | { tipo: "feature"; valor: number }
  | { tipo: "soporte"; cliente: string };

type Estado =
  | { estado: "abierto" | "en_progreso"; fechaCierre?: never }
  | { estado: "cerrado"; fechaCierre: Date };

type Ticket = TicketBase & Detalle & Estado;
type Bug = Extract<Ticket, { tipo: "bug" }>;
type TicketCerrado = Extract<Ticket, { estado: "cerrado" }>;
type NuevoTicket = Pick<TicketBase, "titulo" | "descripcion"> & Detalle;
type Edicion = Partial<Pick<TicketBase, "titulo" | "descripcion">>;

// Filtro genérico: con un type guard, el resultado queda con el tipo estrecho
function filtrar<T, S extends T>(items: readonly T[], guard: (x: T) => x is S): S[] {
  return items.filter(guard);
}

function filtrarPor<T, K extends keyof T>(items: readonly T[], clave: K, valor: T[K]): T[] {
  return items.filter((item) => item[clave] === valor);
}

const estaCerrado = (t: Ticket): t is TicketCerrado => t.estado === "cerrado";

class GestorTickets {
  // Privado a propósito: un Partial libre permitiría poner
  // estado "cerrado" sin fechaCierre
  private readonly repo = new Repositorio<Ticket>();

  crear(datos: NuevoTicket): Ticket {
    return this.repo.crear({ ...datos, estado: "abierto" });
  }

  editar(id: number, cambios: Edicion): Ticket | undefined {
    return this.repo.actualizar(id, cambios);
  }

  cambiarEstado(id: number, nuevo: Estado): Ticket | undefined {
    const actual = this.repo.buscar(id);
    if (!actual) return undefined;
    // Se quita el estado anterior (incluida la fecha, si se reabre)
    const { estado, fechaCierre, ...resto } = actual;
    const ticket: Ticket = { ...resto, ...nuevo };
    this.repo.reemplazar(ticket);
    return ticket;
  }

  eliminar(id: number): boolean {
    return this.repo.eliminar(id);
  }

  listar(): readonly Ticket[] {
    return this.repo.listar();
  }

  contarPorEstado(): Record<Ticket["estado"], number> {
    const total: Record<Ticket["estado"], number> = { abierto: 0, en_progreso: 0, cerrado: 0 };
    for (const { estado } of this.listar()) total[estado]++;
    return total;
  }
}

{
  console.log("\n--- 10 ---");
  const gestor = new GestorTickets();
  const bug = gestor.crear({ tipo: "bug", titulo: "Login roto", descripcion: "Error 500", severidad: "alta" });
  const feature = gestor.crear({ tipo: "feature", titulo: "Modo oscuro", descripcion: "Tema", valor: 5 });
  gestor.crear({ tipo: "soporte", titulo: "Clave", descripcion: "Restablecer", cliente: "Marta" });

  gestor.editar(bug.id, { titulo: "Login caído" });
  gestor.cambiarEstado(feature.id, { estado: "en_progreso" });
  gestor.cambiarEstado(bug.id, { estado: "cerrado", fechaCierre: new Date() });

  // @ts-expect-error: un ticket cerrado exige fechaCierre
  const invalido: Estado = { estado: "cerrado" };

  const bugs: Bug[] = filtrar(gestor.listar(), esTipo<Ticket, "bug">("bug"));
  console.log(bugs.map(({ titulo, severidad }) => `${titulo} (${severidad})`));
  console.log(filtrar(gestor.listar(), estaCerrado).map(({ titulo, fechaCierre }) =>
    `${titulo}: ${fechaCierre.toISOString().slice(0, 10)}`));
  console.log(filtrarPor(gestor.listar(), "estado", "abierto").map((t) => t.titulo));
  console.log(gestor.contarPorEstado());
}