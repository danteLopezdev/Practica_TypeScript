/* ============================================================
 * 8. Repositorio genérico
 * ============================================================ */
// Omit aplicado a cada miembro de una unión (el Omit normal pierde
// las propiedades que no son comunes; importa en el ejercicio 10)
type SinId<T> = T extends unknown ? Omit<T, "id"> : never;

class Repositorio<T extends { id: number }> {
  private items: T[] = [];
  private siguienteId = 1;

  crear(datos: SinId<T>): T {
    // La aserción es necesaria: TS no puede probar que esto reconstruye T
    const nuevo = { ...datos, id: this.siguienteId++ } as unknown as T;
    this.items.push(nuevo);
    return nuevo;
  }

  buscar(id: number): T | undefined {
    return buscarPorId<T>(this.items, id);
  }

  actualizar(id: number, cambios: Partial<SinId<T>>): T | undefined {
    const actual = this.buscar(id);
    if (!actual) return undefined;
    const nuevo = { ...actual, ...cambios, id } as T;
    this.reemplazar(nuevo);
    return nuevo;
  }

  reemplazar(item: T): boolean {
    const i = this.items.findIndex((x) => x.id === item.id);
    if (i === -1) return false;
    this.items[i] = item;
    return true;
  }

  eliminar(id: number): boolean {
    const antes = this.items.length;
    this.items = this.items.filter((x) => x.id !== id);
    return this.items.length < antes;
  }

  listar(): readonly T[] {
    return [...this.items];
  }
}

{
  console.log("\n--- 8 ---");
  const repo = new Repositorio<Producto>();
  const { id } = repo.crear({ nombre: "Teclado", precio: 90, stock: 10 });
  repo.actualizar(id, { stock: 8 });
  console.log(repo.buscar(id), repo.listar().length);
  console.log(repo.eliminar(id), repo.listar().length);
}