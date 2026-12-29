/* ============================================================
 * 6. Respuesta de API
 * ============================================================ */
type Respuesta<T> =
  | { estado: "cargando" }
  | { estado: "exito"; data: T }
  | { estado: "error"; mensaje: string };

function renderizar<T>(
  respuesta: Respuesta<T>,
  mostrar: (data: T) => string = (data) => JSON.stringify(data),
): string {
  switch (respuesta.estado) {
    case "cargando":
      return "Cargando...";
    case "exito":
      return `Datos: ${mostrar(respuesta.data)}`;
    case "error":
      return `Error: ${respuesta.mensaje}`;
    default:
      return assertNever(respuesta);
  }
}

{
  console.log("\n--- 6 ---");
  console.log(renderizar<string[]>({ estado: "cargando" }));
  console.log(renderizar<string[]>({ estado: "exito", data: ["a", "b"] }, (d) => d.join(" | ")));
  console.log(renderizar<string[]>({ estado: "error", mensaje: "Sin conexión" }));
}