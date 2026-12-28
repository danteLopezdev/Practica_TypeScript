interface Curso { codigo: string; nombre: string; creditos: number; }
interface Estudiante { nombre: string; ciclo: number; matricular(c: Curso): void; }
interface Docente { nombre: string; especialidad: string; }

function esCursoV2(v: unknown): v is Curso {
  return (
    typeof v === "object" && v !== null &&
    "codigo" in v && typeof v.codigo === "string" &&
    "nombre" in v && typeof v.nombre === "string" &&
    "creditos" in v && typeof v.creditos === "number"
  );
}
const dato: unknown = null;
if (esCursoV2(dato)) console.log(dato.nombre.toUpperCase());

// ───── 3. Estudiante o Docente ─────
function presentar(p: Estudiante | Docente): string {
  if ("ciclo" in p) return `${p.nombre} cursa el ciclo ${p.ciclo}`;
  return `${p.nombre} enseña ${p.especialidad}`;
}