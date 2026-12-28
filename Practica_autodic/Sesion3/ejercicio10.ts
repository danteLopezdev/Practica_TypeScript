interface Curso { codigo: string; nombre: string; creditos: number; }

function tienePropiedad<K extends PropertyKey>(obj: unknown, clave: K): obj is Record<K, unknown> {
  return ((typeof obj === "object" && obj !== null) || typeof obj === "function") && clave in obj;
}

function esCurso(v: unknown): v is Curso {
  return (
    tienePropiedad(v, "codigo") && typeof v.codigo === "string" && v.codigo.trim() !== "" &&
    tienePropiedad(v, "nombre") && typeof v.nombre === "string" && v.nombre.trim() !== "" &&
    tienePropiedad(v, "creditos") && typeof v.creditos === "number" &&
    Number.isInteger(v.creditos) && v.creditos > 0 &&
    Object.keys(v).every((k) => k === "codigo" || k === "nombre" || k === "creditos")
  );
}

function esArrayDe<T>(valor: unknown, guard: (x: unknown) => x is T): valor is T[] {
  return Array.isArray(valor) && valor.every(guard);
}

type Resultado<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function esResultado<T>(v: unknown, esData: (x: unknown) => x is T): v is Resultado<T> {
  if (!tienePropiedad(v, "ok")) return false;
  if (v.ok === true) return tienePropiedad(v, "data") && esData(v.data);
  if (v.ok === false) return tienePropiedad(v, "error") && typeof v.error === "string";
  return false;
}

function parsear<T>(json: string, guard: (x: unknown) => x is T): T | null {
  try {
    const v: unknown = JSON.parse(json);
    return guard(v) ? v : null;
  } catch {
    return null;
  }
}

const esCursos = (x: unknown): x is Curso[] => esArrayDe(x, esCurso);
const esRespuesta = (x: unknown): x is Resultado<Curso[]> => esResultado(x, esCursos);

console.log(parsear('{"ok":true,"data":[{"codigo":"A1","nombre":"BD","creditos":4}]}', esRespuesta));
console.log(parsear("{roto", esRespuesta)); // null

export {};