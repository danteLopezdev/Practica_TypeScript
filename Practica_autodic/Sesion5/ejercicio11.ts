export {};

function assertNever(x: never): never {
  throw new Error(`Caso no contemplado: ${JSON.stringify(x)}`);
}

/* ============================================================
 * 1. EventBus tipado
 * ============================================================ */
type Eventos = {
  login: { userId: number };
  logout: undefined;
  error: { mensaje: string };
};

type Manejador<P> = (payload: P) => void;
// Si el payload es undefined, el argumento se puede omitir
type Args<P> = [P] extends [undefined] ? [payload?: P] : [payload: P];

class EventBus<E extends object> {
  private manejadores: { [K in keyof E]?: Set<Manejador<E[K]>> } = {};

  on<K extends keyof E>(evento: K, fn: Manejador<E[K]>): () => void {
    const set: Set<Manejador<E[K]>> = (this.manejadores[evento] ??= new Set());
    // Envoltorio: cada suscripción es independiente, aunque se repita fn
    const propio: Manejador<E[K]> = (p) => fn(p);
    set.add(propio);
    return () => {
      set.delete(propio);
    };
  }

  emit<K extends keyof E>(evento: K, ...[payload]: Args<E[K]>): void {
    // Copia: desuscribirse durante el emit no altera esta ronda
    const set: Set<Manejador<E[K]>> | undefined = this.manejadores[evento];
    [...(set ?? [])].forEach((fn) => fn(payload as E[K]));
  }
}

{
  console.log("\n--- 1 ---");
  const bus = new EventBus<Eventos>();
  const salir = bus.on("login", ({ userId }) => console.log("login", userId));
  bus.on("logout", () => console.log("logout"));
  bus.emit("login", { userId: 7 });
  bus.emit("logout");
  salir();
  bus.emit("login", { userId: 8 }); // ya no imprime

  const comprobaciones = () => {
    // @ts-expect-error: falta el payload
    bus.emit("login");
    // @ts-expect-error: payload de otro evento
    bus.emit("error", { userId: 1 });
  };
}