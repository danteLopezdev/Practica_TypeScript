function procesarEstudiante(data : {nombre : string , notas : Array<number>}) : {nombre : string , promedio : number , aprobado : boolean}{
    return {
        nombre : data.nombre,
        promedio : data.notas.reduce((suma : number , a : number) => suma + a) / (data.notas.length),
        aprobado : (data.notas.reduce((suma : number , a : number ) => suma + a) / (data.notas.length)) >= 14
    }
};