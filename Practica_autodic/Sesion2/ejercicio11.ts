import {Curso} from "./ejercicio1.ts";
import {Estudiante} from "./ejercicio2.ts";

const mate: Curso = { nombre: "Matematica III", creditos: 4, nota: 15 };
const esta: Curso = { nombre: "Estadistica", creditos: 3, nota: 12 };
const logica: Curso = { nombre: "Logica Digital", creditos: 3, nota: 18 };
const bd: Curso = { nombre: "Diseño de BD", creditos: 4 };
const progra: Curso = { nombre: "Programacion II", creditos: 3, nota: 19 };
const io: Curso = { nombre: "Inv. Operaciones", creditos: 4, nota: 17 };
const cursos: Curso[] = [mate, esta, logica, bd];

const estudiantes: Estudiante[] = [
  { nombre: "Dante", edad: 18, ciclo: 4, cursos: [mate, esta, logica, bd] },
  { nombre: "Ana", edad: 19, ciclo: 4, cursos: [progra, io] },
  { nombre: "Luis", edad: 18, ciclo: 3, cursos: [bd] },
];

function arrayVacioError (mensaje : string) : never{
    throw new Error(mensaje);
}

const obtenerUltimo = <T>(lista : any[]) : any =>{
    if(lista.length === 0){
        return arrayVacioError("El array esta vacio , no se puede hacer la operacion");
    }
    const ultimo : T = lista[lista.length -1];
    return ultimo;
}

console.log(obtenerUltimo<Curso>(cursos));
console.log(obtenerUltimo<Estudiante>(estudiantes));
console.log(obtenerUltimo([1, 2, 3]));

