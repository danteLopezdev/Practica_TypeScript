let calcularPromedio = (notas : Array<number> ) : number =>{
    let suma : number = 0;
    for (let i : number = 0 ; i < notas.length ; i++){
        suma += notas[i];
    }
    let promedio = suma / notas.length;
    return promedio;
}

let clasificarEstudiante = (promedio : number) : string =>{
    let veredicto : string;
    if(promedio >= 17){
        veredicto = "Excelente";
    }else if(promedio >= 14){
        veredicto = "Bueno";
    }else{
        veredicto = "En riesgo";
    }
    return veredicto;
}

let notasDanny:Array<number> = [18,17,16,19,20];

let promedioDanny:number = calcularPromedio (notasDanny);

let clasificacionDanny:string = clasificarEstudiante(promedioDanny);

console.log(clasificacionDanny);