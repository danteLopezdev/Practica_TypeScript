interface Curso { codigo: string; nombre: string; creditos: number; }

// ───── 6. estaDefinido<T> ─────
function estaDefinido<T>(v: T | null | undefined): v is T {
  return v !== null && v !== undefined; // conserva 0, "" y false
}
const lista: (Curso | null | undefined)[] = [{ codigo: "A1", nombre: "TS", creditos: 4 }, null, undefined];
const cursos: Curso[] = lista.filter(estaDefinido);

console.log(cursos);

export {};