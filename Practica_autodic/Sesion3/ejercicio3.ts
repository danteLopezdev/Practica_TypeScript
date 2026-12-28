interface Estudiante { nombre: string; ciclo: number; matricular(c: Curso): void; }
interface Docente { nombre: string; especialidad: string; }

function presentar(p: Estudiante | Docente): string {
  if ("ciclo" in p) return `${p.nombre} cursa el ciclo ${p.ciclo}`;
  return `${p.nombre} enseña ${p.especialidad}`;
};

