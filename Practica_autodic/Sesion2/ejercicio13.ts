import type {Estudiante} from "./ejercicio2.ts";
import {estudiantes} from "./ejercicio11.ts";
import { promedioEstudiante } from "./ejercicio2.ts";

type ConPromedio <T> = T & {promedio : number};


const rankingCompleto = (estudiantes : Estudiante[]) : ConPromedio<Estudiante>[] => {
    if(estudiantes.length === 0 ) throw new Error("El array de estudiantes esta vacio");
    return estudiantes
    .map((estudiante) => ( {...estudiante , promedio : promedioEstudiante(estudiante) }))
    .sort((a,b) => b.promedio - a.promedio);
}

console.log(rankingCompleto(estudiantes));