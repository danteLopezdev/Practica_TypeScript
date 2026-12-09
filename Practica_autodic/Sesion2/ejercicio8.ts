import {Estudiante , estudiante1, estudiante2 , estudiante3, estudiante4 , estudiante5 , promedioEstudiante}
from "./ejercicio2.ts";

import {arrayVacioError}
from "./ejercicio6.ts";


type Veredicto = "Excelente" | "Bueno" | "En riesgo" ;

const veredictosDeGrupo = (estudiantes : Array<Estudiante>) : Array <Veredicto> =>{

    if(estudiantes.length == 0){
        return arrayVacioError("El array de estudiantes esta vacio");
    };

    const promedios_estudiantes : Array<number> = estudiantes.map((estudiante : Estudiante) =>{
        return promedioEstudiante(estudiante)
    });

    const veredictos : Array<Veredicto> = promedios_estudiantes.map( (promedio:number) =>{
        if(promedio >= 18){
            return "Excelente";
        }else if(promedio >= 13){
            return "Bueno";
        }else{
            return "En riesgo";
        }
        
    });

    return veredictos;
}

export const salon1 : Estudiante [] = [estudiante1, estudiante2 , estudiante3, estudiante4, estudiante5];
