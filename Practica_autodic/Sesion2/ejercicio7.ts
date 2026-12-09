import {Estudiante , estudiante1 , estudiante2, estudiante3 , estudiante4 , estudiante5}
from './ejercicio2.ts';

import {arrayVacioError}
from "./ejercicio6.ts";

const nombresConCicloActual = (estudiantes : Array<Estudiante> , ciclo : number) : Array<string> => {

    if(estudiantes.length == 0){
       return  arrayVacioError("El array estudiante esta vacio");
    };

    const estudiantes_actuales = estudiantes.filter((estudiante : Estudiante)  =>{
        return estudiante.ciclo == ciclo;
    });

    const extraer_nombres = estudiantes_actuales.map((estudiante :Estudiante) =>{
        return estudiante.nombre;
    });

    return extraer_nombres;
}

console.log(nombresConCicloActual([estudiante1,estudiante2,estudiante3, estudiante4, estudiante5], 4));