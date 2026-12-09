import {Estudiante, promedioEstudiante, estudiante1, estudiante2} from "./ejercicio2.ts";
type Veredicto = "Excelente" | "Bueno" | "En riesgo";

interface ReporteCiclo {
    readonly codigoEstudiante : string,
    ciclo : number,
    promedio : number,
    veredicto : Veredicto
}

let generarReporte = (student : Estudiante) : ReporteCiclo =>{
    let promedio: number = promedioEstudiante(student);
    let veredict:Veredicto;
    if(promedio >= 17) {
        veredict = "Excelente";
    } else if(promedio >= 14){
        veredict = "Bueno";
    }else {
        veredict= "En riesgo";
    }

    return {
        codigoEstudiante : `${student.nombre}${student.edad}${student.ciclo}`,
        ciclo : student.ciclo,
        promedio : promedio,
        veredicto : veredict
    };
};

console.log(generarReporte(estudiante1));
console.log(generarReporte(estudiante2));
