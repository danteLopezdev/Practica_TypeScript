import {Curso , curso1 , curso2 , curso3, curso4, curso5, curso6 , curso7} 
from "./ejercicio1.ts";

export const arrayVacioError = (mensaje : string) : never =>{
    throw new Error(mensaje);
};

let cursosAprobados = (cursos : Array<Curso>) : Array<Curso> =>{
    if(cursos.length == 0){
        return arrayVacioError("Este array de Curso esta vacio");
    }
    let cursos_filter = cursos.filter(curso => {
        return curso.nota !== undefined && curso.nota >= 14;
    })
    return cursos_filter;   
} ;


