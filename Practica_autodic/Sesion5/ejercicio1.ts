export {}; // convierte el archivo en módulo

/* ============================================================
 * 1. Registro de alumnos
 * ============================================================ */
type Alumno = {
  id: string | number;
  nombre: string;
  notas: number[];
};

function buscarPorId<T extends { id: string | number }>(
  items: readonly T[],
  id: T["id"],
): T | undefined {
  return items.find((item) => item.id === id);
}

function describirAlumno(alumnos: readonly Alumno[], id: Alumno["id"]): string {
  const alumno = buscarPorId(alumnos, id);
  if (alumno === undefined) {
    return `No existe el alumno con id ${id}`;
  }
  // Aquí TypeScript ya sabe que es Alumno
  const { nombre, notas } = alumno;
  if (notas.length === 0) return `${nombre}: sin notas`;
  const promedio = notas.reduce((a, b) => a + b, 0) / notas.length;
  return `${nombre}: promedio ${promedio.toFixed(2)}`;
}

{
  console.log("\n--- 1 ---");
  const alumnos: Alumno[] = [
    { id: 1, nombre: "Ana", notas: [15, 18, 17] },
    { id: "A-2", nombre: "Luis", notas: [] },
  ];
  console.log(describirAlumno(alumnos, 1));
  console.log(describirAlumno(alumnos, "A-2"));
  console.log(describirAlumno(alumnos, 99));
}