type unidadOrigen = "C" | "F" | "K";

function errorOrigen (mensaje : string) : never {
    throw new Error (mensaje);
}

const convertirTemperatura = (valor : number , origen : unidadOrigen) : number =>{
    let valor_convertido : number;
    if(origen === "F"){
        valor_convertido = (valor - 32) * 5 / 9 ;
    } else if (origen === "K"){
        valor_convertido = valor - 273.15;
    }else if (origen === "C"){
        valor_convertido = valor;
    }else{
        errorOrigen("Unidad invalida");
    }

    return valor_convertido;

}

console.log(convertirTemperatura(212, "F"));
console.log(convertirTemperatura(300, "K"));
console.log(convertirTemperatura(100, "X" as unidadOrigen));