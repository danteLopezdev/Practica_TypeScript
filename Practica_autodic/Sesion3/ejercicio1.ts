interface Curso { codigo: string; nombre: string; creditos: number; }
interface Estudiante { nombre: string; ciclo: number; matricular(c: Curso): void; }
interface Docente { nombre: string; especialidad: string; }

function esCurso(valor: unknown): valor is Curso {

    if (typeof valor !== "object" || valor === null) {
        return false;
    }

    if (
        !("nombre" in valor) ||
        !("creditos" in valor) ||
        !("nota" in valor)
    ) {
        return false;
    }

    return (
        typeof valor.nombre === "string" &&
        typeof valor.creditos === "number" &&
        typeof valor.nota === "number"
    );
}