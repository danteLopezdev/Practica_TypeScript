/* ============================================================
 * 3. Formateador
 * ============================================================ */
type Formateable = string | number | Date | string[];

function formatear(valor: Formateable): string {
  if (typeof valor === "string") return `Texto: ${valor.trim()}`;
  if (typeof valor === "number") return `Número: ${valor.toFixed(2)}`;
  if (valor instanceof Date) return `Fecha: ${valor.toISOString().slice(0, 10)}`;
  if (Array.isArray(valor)) return `Lista: ${valor.join(", ")}`;
  const imposible: never = valor;
  return imposible;
}

function map<T, U>(items: readonly T[], fn: (item: T, indice: number) => U): U[] {
  const resultado: U[] = [];
  items.forEach((item, i) => resultado.push(fn(item, i)));
  return resultado;
}

{
  console.log("\n--- 3 ---");
  const valores: Formateable[] = ["  hola ", 3.14159, new Date("2026-12-29"), ["a", "b"]];
  console.log(map(valores, (v) => formatear(v)));
}