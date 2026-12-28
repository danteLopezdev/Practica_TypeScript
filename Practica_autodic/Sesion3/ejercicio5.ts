interface Alumno { nombre: string; beca?: string; }
interface Egresado { nombre: string; titulo: string; }

// Forma A: preguntar por la propiedad obligatoria
function infoIn(p: Alumno | Egresado): string {
  if ("titulo" in p) return p.titulo;
  return p.beca?.toUpperCase() ?? "Sin beca";
}

// Forma B: unión discriminada
type Persona =
  | (Alumno & { tipo: "alumno" })
  | (Egresado & { tipo: "egresado" });

function infoTipo(p: Persona): string {
  if (p.tipo === "egresado") return p.titulo;
  return p.beca?.toUpperCase() ?? "Sin beca";
}