function parsear<T>(json: string, guard: (x: unknown) => x is T): T | null {
  try {
    const v: unknown = JSON.parse(json);
    return guard(v) ? v : null;
  } catch {
    return null;
  }
}

// Versión estricta: créditos enteros y positivos, sin propiedades extra
function esCurso(v: unknown): v is Curso {
  return (
    esCursoV8(v) &&
    v.codigo.trim() !== "" &&
    v.nombre.trim() !== "" &&
    Number.isInteger(v.creditos) && // rechaza 2.5 e Infinity (1e999)
    v.creditos > 0 &&               // rechaza -5
    Object.keys(v).every((k) => k === "codigo" || k === "nombre" || k === "creditos")
  );
}

const esCursos = (x: unknown): x is Curso[] => esArrayDe(x, esCurso);
const esRespuesta = (x: unknown): x is Resultado<Curso[]> => esResultado(x, esCursos);