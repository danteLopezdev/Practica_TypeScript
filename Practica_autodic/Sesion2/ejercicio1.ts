export interface Curso {
    nombre : string,
    creditos : number,
    nota ?: number
};

export let estaAprobado = (curso:Curso) : boolean =>{
    let veredicto : boolean;
    if(curso.nota !== undefined && curso.nota >=14){
        veredicto = true;
    }else{
        veredicto = false;
    }

    return veredicto;
};

export const curso1 : Curso  = {
    nombre : "Matematica III",
    creditos : 4,
};

export const curso2 : Curso = {
    nombre : "Lenguaje de programacion II",
    creditos : 3,
    nota : 19
};

export const curso3 : Curso = {
    nombre : "Estadistica general",
    creditos : 3,
};

export const curso4 : Curso = {
    nombre : "Diseño de Base de Datos",
    creditos : 3,
    nota : 18
};
export const curso5 : Curso = {
    nombre : "Analisis y modelamiento de Software",
    creditos : 3,
    nota : 18
};

export const curso6 : Curso = {
    nombre : "Logica Digital",
    creditos : 3,
    nota : 17
};

export const curso7 : Curso = {
    nombre : "Investigacion de Operaciones",
    creditos : 3,
};

