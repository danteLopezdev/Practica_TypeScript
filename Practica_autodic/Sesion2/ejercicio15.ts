import type {Curso} from "./ejercicio1.ts";

type EstadoCurso =
  | { estado: "aprobado"; nota: number }
  | { estado: "desaprobado"; puntosFaltantes: number }
  | { estado: "pendiente" };

function error(mensaje : string) : never {
    throw new Error(mensaje);
};

function describir(e: EstadoCurso) : string {
    switch (e.estado){
        case "aprobado" :
            return `Aprobado con ${e.nota}`;
        case "desaprobado":
            return `Desaprobado, faltan ${e.puntosFaltantes} puntos`;
        case "pendiente":
            return "Aun no hay nota cargada";
        default : {
            const imposible : never = e;
            return error(`Caso inválido: ${JSON.stringify(imposible)}`);
        }
    }
}

const evaluarCurso = (curso:Curso) : EstadoCurso =>{
    let veredicto : EstadoCurso ;
    if(curso.nota === undefined) veredicto =  { estado: "pendiente" };
    else if (curso.nota < 14) veredicto = { estado: "desaprobado", puntosFaltantes: 14 - curso.nota }
    else  veredicto =  { estado: "aprobado" , nota: curso.nota }

    return veredicto;
};

import { cursos } from "./ejercicio11.ts";

cursos.forEach((curso) => console.log(curso.nombre, "->", describir(evaluarCurso(curso))));

