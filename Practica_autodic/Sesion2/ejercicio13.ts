import {Estudiante} from "./ejercicio2.ts";
import {estudiantes} from "./ejercicio11.ts";
import {Curso} from "./ejercicio1.ts";
type ConPromedio <T> = T & {promedio : number};

const rankingCompleto = (estudiantes : Estudiante[]) : ConPromedio<Estudiante>[] => {
    let arrayPromedioEstudiante : ConPromedio<Estudiante>[] = [];
    let unidadPromedio : ConPromedio<Estudiante>;
    for(let Estudiante of estudiantes) {
        let cursos = Estudiante.cursos.filter((curso) => curso.nota !== undefined);
        let acumulado : number = 0;
        cursos.forEach((curso) => curso.nota === undefined ? acumulado += 0  : acumulado += curso.nota);
        let promedio = acumulado / cursos.length;
        unidadPromedio = {
            nombre : Estudiante.nombre,
            edad : Estudiante.edad,
            ciclo : Estudiante.ciclo,
            cursos : Estudiante.cursos,
            promedio : promedio
        };

        arrayPromedioEstudiante.push(unidadPromedio);
    }

    arrayPromedioEstudiante.sort((a, b) => b.promedio - a.promedio);

    return arrayPromedioEstudiante;
}

console.log(rankingCompleto(estudiantes));