interface Curso { codigo: string; nombre: string; creditos: number; }

function tienePropiedad<K extends PropertyKey>(obj: unknown, clave: K): obj is Record<K, unknown> {
  return ((typeof obj === "object" && obj !== null) || typeof obj === "function") && clave in obj;
}

function esCurso(v: unknown): v is Curso {
  return (
    tienePropiedad(v, "codigo") && typeof v.codigo === "string" &&
    tienePropiedad(v, "nombre") && typeof v.nombre === "string" &&
    tienePropiedad(v, "creditos") && typeof v.creditos === "number"
  );
}

console.log(esCurso({ codigo: "A1", nombre: "BD", creditos: 4 }));

export {};