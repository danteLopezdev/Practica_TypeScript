import {Estudiante, promedioEstudiante}
from "./ejercicio2";

import {salon1}
from "./ejercicio8.ts";

import {arrayVacioError}
from "./ejercicio6.ts";

const rankingPorPromedio = (estudiantes : Estudiante[]) : [string , number][] =>{
    if(estudiantes.length == 0){
            return  arrayVacioError("Este array de estudiantes esta vacio");
     }
    const promedios_estudiantes : Array<number> = estudiantes.map((estudiante : Estudiante) =>{
            return promedioEstudiante(estudiante)
        });
    type conPromedio = {promedio:number};
    type estudianteConPromedio = Estudiante & conPromedio;
    const copia_estudiantes = estudiantes.map((estudiante: Estudiante, index) => {
        const copia_estudiante : (estudianteConPromedio) = {...estudiante , promedio : promedios_estudiantes[index]};
        return copia_estudiante;
    });
    type estudianteTupla = [string, number];
    const selectNombrePromedio : estudianteTupla[] = copia_estudiantes.map((estudiante: estudianteConPromedio) => {
        return [estudiante.nombre , estudiante.promedio];
    });

    selectNombrePromedio.sort((a: estudianteTupla , b: estudianteTupla) => b[1] - a[1]);

    return selectNombrePromedio;
    
}

console.log(rankingPorPromedio(salon1));