import {cursos} from "./ejercicio11.ts";
import {estudiantes} from "./ejercicio11.ts";

const filtrarPorCampo = <T , K extends keyof T> (lista : T[] , campo : K , valor : T[K]) : T[] => {
    return lista.filter((elemento) => elemento[campo] === valor );
    
}

console.log(filtrarPorCampo(cursos, "creditos", 4));
console.log(filtrarPorCampo(estudiantes, "ciclo", 4));
