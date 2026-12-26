import {Curso} from "./ejercicio1.ts";
import {curso1 , curso2, curso3, curso4, curso5, curso6, curso7} from "./ejercicio1.ts";


interface Persona {
    nombre : string,
    edad : number
};

export interface Estudiante extends Persona {
    ciclo : number,
    cursos : Array<Curso> 
};

export let promedioEstudiante = (student : Estudiante) : number =>{
    let promedio_aprox : number;
    let cursos_conNota = student.cursos.filter(curso => curso.nota !== undefined);
    
    if(cursos_conNota.length == 0){
        return 0;
    }

    let notas = cursos_conNota.map(curso => curso.nota);
    let suma = 0;
    notas.forEach((nota) =>{
        suma += nota ?? 0;
    });
    let promedio = suma / cursos_conNota.length;
    promedio_aprox = Number(promedio.toFixed(2));
    return promedio_aprox;
}

export const estudiante1 : Estudiante = {
    nombre : "Dante",
    edad : 18,
    ciclo : 4,
    cursos : [curso1, curso2, curso3, curso4, curso5 , curso6 , curso7]
};

export const estudiante2 : Estudiante = {
    nombre : "Lutber",
    edad : 19,
    ciclo : 4,
    cursos : [curso1, curso2 ,curso3, curso4, curso5 , curso6 , curso7]
};

export const estudiante3 : Estudiante = {
    nombre : "Diego",
    edad : 19,
    ciclo : 4,
    cursos : [curso1, curso2 ,  curso3, curso4, curso5 , curso6 , curso7]
};

export const estudiante4 : Estudiante = {
    nombre : "Anderson",
    edad : 19,
    ciclo : 4,
    cursos : [curso1, curso2 ,  curso3, curso4, curso5 , curso6 , curso7]
};
export const estudiante5 : Estudiante = {
    nombre : "Anderson Lloclla",
    edad : 19,
    ciclo : 5,
    cursos : [curso1, curso2 ,  curso3, curso4, curso5 , curso6 , curso7]
};
