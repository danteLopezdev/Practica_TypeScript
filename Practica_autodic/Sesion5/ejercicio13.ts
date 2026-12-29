/* ============================================================
 * 3. Validadores componibles
 * ============================================================ */
type Validador<T> = (x: unknown) => Result<T, string>;
// infer extrae el T que hay dentro del validador
type Infer<V> = V extends Validador<infer T> ? T : never;

const texto: Validador<string> = (x) =>
  typeof x === "string" ? ok(x) : err("se esperaba texto");

const numero: Validador<number> = (x) =>
  typeof x === "number" && Number.isFinite(x) ? ok(x) : err("se esperaba número");

function arreglo<T>(v: Validador<T>): Validador<T[]> {
  return (x) => {
    if (!Array.isArray(x)) return err("se esperaba arreglo");
    const salida: T[] = [];
    for (let i = 0; i < x.length; i++) {
      const r = v(x[i]);
      if (!r.ok) return err(`[${i}]: ${r.error}`);
      salida.push(r.valor);
    }
    return ok(salida);
  };
}

type Forma = Record<string, Validador<unknown>>;
// Mapped type: mismas claves, cada una con el tipo de su validador
type Objeto<F extends Forma> = { [K in keyof F]: Infer<F[K]> };

function objeto<F extends Forma>(forma: F): Validador<Objeto<F>> {
  return (x) => {
    if (typeof x !== "object" || x === null || Array.isArray(x)) {
      return err("se esperaba objeto");
    }
    const entrada = x as Record<string, unknown>;
    const salida: [string, unknown][] = [];
    for (const [clave, validar] of Object.entries(forma)) {
      // Solo propiedades propias, no heredadas
      const r = validar(Object.hasOwn(entrada, clave) ? entrada[clave] : undefined);
      if (!r.ok) return err(`${clave}: ${r.error}`);
      salida.push([clave, r.valor]);
    }
    // Las claves extra se descartan
    return ok(Object.fromEntries(salida) as Objeto<F>);
  };
}

const curso = objeto({
  titulo: texto,
  creditos: numero,
  alumnos: arreglo(objeto({ nombre: texto })),
});
type Curso = Infer<typeof curso>; // inferido, sin escribirlo dos veces

{
  console.log("\n--- 3 ---");
  const bueno: unknown = { titulo: "TS", creditos: 4, alumnos: [{ nombre: "Ana" }] };
  const malo: unknown = { titulo: "TS", creditos: 4, alumnos: [{ nombre: 5 }] };
  const r = curso(bueno);
  if (r.ok) {
    const c: Curso = r.valor;
    console.log(c.alumnos.map((a) => a.nombre));
  }
  console.log(curso(malo));
}