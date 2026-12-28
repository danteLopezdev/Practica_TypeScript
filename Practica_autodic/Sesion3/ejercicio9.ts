type Resultado<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function esResultado<T>(v: unknown, esData: (x: unknown) => x is T): v is Resultado<T> {
  if (!tienePropiedad(v, "ok")) return false;
  if (v.ok === true) return tienePropiedad(v, "data") && esData(v.data);
  if (v.ok === false) return tienePropiedad(v, "error") && typeof v.error === "string";
  return false;
}