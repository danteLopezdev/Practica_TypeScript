let resumenCiclo = (...notas : number[]) => {
    
    let total = 0;
    notas.forEach(nota => {
        total += nota;
    });

    let promedio = total / notas.length;
    let promedio_aprox = Number(promedio.toFixed(2));

    let mejorNota = notas.reduce((max : number , a :number) => {
       return  max > a ? max : a;
    });

    let peorNota = notas.reduce((min : number , a :number) =>{
        return min < a ? min : a;
    });

    function esNotaAprobatoria (nota :number) : boolean {
        return nota >= 14;
    }

    let aprobadas = notas.filter(nota => esNotaAprobatoria(nota)).length;
    return {total , promedio : promedio_aprox , mejorNota , peorNota , notasAprobadas : aprobadas};
}

let ciclo1 = resumenCiclo (18,19,17,14,17,16);
console.log(ciclo1);