import type {Curso} from "./ejercicio1.ts";

const actualizarCurso = (curso : Curso, cambios : Partial<Omit<Curso, "nombre">>) : Curso =>{
    return {...curso , ...cambios};
};

const resumirCursos = (cursos : Curso[]) : Pick<Curso , "nombre" | "creditos">[] =>{
    let resumen = cursos.map((curso) => (
         {nombre : curso.nombre ,creditos: curso.creditos}
    ));
    return resumen;
}

