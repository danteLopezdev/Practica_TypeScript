import {Estudiante} from "./ejercicio2.ts";
import {curso1 , curso2} from "./ejercicio1.ts";

type conId = {
    id:number;
};

type DatosContacto = {
    correo : string ,
    telefono ?: string
};

type EstudianteCompleto = Estudiante & conId & DatosContacto;

const estudiante1Completo : EstudianteCompleto = {
    nombre : "Dante",
    edad : 18,
    ciclo : 4,
    cursos : [curso1, curso2],
    id : 100192140,
    correo : "100192140@cientifica.edu.pe",
    telefono : "934567980"
};

const {id , correo : correoEstudiante } = estudiante1Completo;
console.log(id, correoEstudiante);
