const datosCrudos : Array<unknown> = ["Dante" , 18 , true , "Algoritmia" , 17.42]

const datoProcesar : unknown = datosCrudos[1];

let procesarDato = (dato : unknown) : string =>{
    let descriptivo : string ;
    if(typeof dato == "number"){
        dato += 10;
        descriptivo = "Este dato es un number";
    }else if(typeof dato == "string"){
        dato += " Hola";
        descriptivo = "Este dato es un string";
    }else if(typeof dato == "boolean"){
        dato = !dato;
        descriptivo = "Este dato es un boolean";
    }else{
        descriptivo = "Este dato es desconocido";
    }

    return descriptivo;
}

console.log(procesarDato(datoProcesar));