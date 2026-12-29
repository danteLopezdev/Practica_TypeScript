/* ============================================================
 * 2. Inventario
 * ============================================================ */
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

interface ProductoElectronico extends Producto {
  garantiaMeses: number;
}

type ItemInventario = Producto | ProductoElectronico;
type NuevoItem = Omit<Producto, "id"> | Omit<ProductoElectronico, "id">;
type Cambios = Partial<Omit<ProductoElectronico, "id">>;

function agregar(inventario: readonly ItemInventario[], datos: NuevoItem): ItemInventario[] {
  const id = Math.max(0, ...inventario.map((p) => p.id)) + 1;
  return [...inventario, { ...datos, id }];
}

function actualizar(
  inventario: readonly ItemInventario[],
  id: number,
  cambios: Cambios,
): ItemInventario[] {
  // "id" va al final: protege el original aunque llegue un objeto con id extra
  return inventario.map((p) => (p.id === id ? { ...p, ...cambios, id: p.id } : p));
}

{
  console.log("\n--- 2 ---");
  let inventario: ItemInventario[] = [];
  inventario = agregar(inventario, { nombre: "Cuaderno", precio: 8, stock: 40 });
  inventario = agregar(inventario, { nombre: "Laptop", precio: 2500, stock: 5, garantiaMeses: 12 });
  inventario = actualizar(inventario, 2, { precio: 2300 });
  // @ts-expect-error: no se permite cambiar el id
  actualizar(inventario, 1, { id: 50 });
  console.log(inventario);
}