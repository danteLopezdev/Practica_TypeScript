import {salon1}
from "./ejercicio8.ts";

import {Estudiante}
from "./ejercicio2.ts";

import {arrayVacioError}
from "./ejercicio6.ts";

type ConId = { id : number};


const asignarIds = (estudiantes : Array<Estudiante>) : Array<(Estudiante & ConId)> => {

    if(estudiantes.length == 0){
        return  arrayVacioError("Este array de estudiantes esta vacio");
    }
    const estudiantes_ConId = estudiantes.map((estudiante : Estudiante , index) =>{
        const idGenerado  :number = index + 1;
        let estudiante_copia = {...estudiante, id : idGenerado};
        return estudiante_copia;
    });

    return estudiantes_ConId;
};

