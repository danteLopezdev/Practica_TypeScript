import type {Curso} from "./ejercicio1.ts";

type EstadoCurso =
  | { estado: "aprobado"; nota: number }
  | { estado: "desaprobado"; puntosFaltantes: number }
  | { estado: "pendiente" };

function error(mensaje : string) : never {
    throw new Error(mensaje);
};

function describir(e: EstadoCurso) : string {
    let descripcion :string;
    switch (e.estado){
        case "aprobado":
            descripcion = "Aprobo satisfactioramente el curso, que tenga unas buenas vacaciones";
            break;
        case "desaprobado":
            descripcion = "Sigase esforzandose, no hay tiempo perdido";
            break;
        case "pendiente":
            descripcion = "Aun las notas no estan cargadas";
            break;
        default:
            error("Caso invalido");
            break;
    }
    return descripcion;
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

