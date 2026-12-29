/* ============================================================
 * 7. JSON seguro
 * ============================================================ */
function esProducto(x: unknown): x is Producto {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x && typeof x.id === "number" &&
    "nombre" in x && typeof x.nombre === "string" &&
    "precio" in x && typeof x.precio === "number" &&
    "stock" in x && typeof x.stock === "number"
  );
}

function parsear(texto: string): unknown {
  try {
    return JSON.parse(texto);
  } catch {
    return undefined;
  }
}

{
  console.log("\n--- 7 ---");
  const malo = '{"id": 1, "nombre": "Mouse", "precio": "50"}'; // precio es texto, falta stock

  // Con aserción: compila, pero nadie revisó nada
  const inseguro = JSON.parse(malo) as Producto;
  try {
    console.log(inseguro.precio.toFixed(2));
  } catch (e) {
    console.log("Con 'as' falló en ejecución:", (e as Error).message);
  }

  // Con type guard: se valida antes de usar
  const dato = parsear(malo);
  if (esProducto(dato)) {
    console.log(dato.precio.toFixed(2));
  } else {
    console.log("Con type guard: dato rechazado");
  }
}