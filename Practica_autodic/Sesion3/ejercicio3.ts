interface Curso { codigo: string; nombre: string; creditos: number; }

interface Estudiante { nombre: string; ciclo: number; matricular(c: Curso): void; }
interface Docente { nombre: string; especialidad: string; }

function presentar(p: Estudiante | Docente): string {
  if ("ciclo" in p) return `${p.nombre} cursa el ciclo ${p.ciclo}`;
  return `${p.nombre} enseña ${p.especialidad}`;
}

console.log(presentar({ nombre: "Rosa", especialidad: "Bases de datos" }));

export {};