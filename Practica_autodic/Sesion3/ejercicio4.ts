interface Examen { puntaje: number; }
interface Practica { entregada: boolean; }
interface Proyecto { repositorio: string; }
interface Exposicion { tema: string; }
type Actividad = Examen | Practica | Proyecto | Exposicion;

function calificar(a: Actividad): string {
  if ("puntaje" in a) return `Examen: ${a.puntaje}`;
  if ("entregada" in a) return a.entregada ? "Práctica entregada" : "Práctica pendiente";
  if ("repositorio" in a) return `Proyecto: ${a.repositorio}`;
  // Si borras la línea siguiente, TypeScript avisa:
  // Type 'Exposicion' is not assignable to type 'never'
  if ("tema" in a) return `Exposición: ${a.tema}`;
  const nunca: never = a;
  return nunca;
}