const entradas: Array<unknown> = ["  Lima  ", 25, "", true, null, "Cusco", 3.5, undefined];

const limpiarEntrada = (dato : unknown) : string => {
    let mensaje : string;
    if(typeof dato === "string"){
        const limpio = dato.trim();
        mensaje = limpio === "" ? "vacio" : limpio;
    }else if (typeof dato === "number"){
        mensaje = `Numero : ${dato}`;
    }else if (typeof dato === "boolean"){
        mensaje = `Booleano : ${dato ? "Si" : "No"}`;
    }else if (dato === null || typeof  dato === "undefined"){
        mensaje = "Sin dato";
    }else{
        mensaje = "Otro tipo de dato";
    }

    return mensaje;
}

entradas.forEach((dato)=>{
    console.log(limpiarEntrada(dato));
});