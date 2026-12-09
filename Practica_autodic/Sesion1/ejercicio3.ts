const curso_1 : { nombre : string , creditos : number , nota : number | undefined} = {
    nombre : "Algoritmia ",
    creditos : 4,
    nota : undefined
};

const curso_2 : { nombre : string , creditos : number , nota : number} = {
    nombre : "Matematica 3",
    creditos : 4,
    nota : 17
};

const curso_3 : { nombre : string , creditos : number , nota : number} = {
    nombre : "Diseño de Base de Datos",
    creditos : 3,
    nota : 19
};


let registrarCurso = (nombre : string  , nota ?: number , creditos : number = 4) : string =>{
    return `${nombre} (${creditos} creditos) - ${nota != undefined ? 'Nota: ' + nota : 'Sin calificar'}`;
}

const curso1 = registrarCurso (curso_1.nombre , curso_1.nota);
const curso2 = registrarCurso (curso_2.nombre , curso_2.nota);
const curso3 = registrarCurso (curso_3.nombre , curso_3.nota , curso_3.creditos)
console.log(curso1);
console.log(curso2);
console.log(curso3);