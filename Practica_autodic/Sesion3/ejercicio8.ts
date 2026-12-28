function tienePropiedad<K extends PropertyKey>(obj: unknown, clave: K): obj is Record<K, unknown> {
  return ((typeof obj === "object" && obj !== null) || typeof obj === "function") && clave in obj;
}

// esCurso del ejercicio 2, refactorizado
function esCursoV8(v: unknown): v is Curso {
  return (
    tienePropiedad(v, "codigo") && typeof v.codigo === "string" &&
    tienePropiedad(v, "nombre") && typeof v.nombre === "string" &&
    tienePropiedad(v, "creditos") && typeof v.creditos === "number"
  );
}