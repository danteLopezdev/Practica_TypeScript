export {}

interface Student {
    id : number ;
    nombre : string ;
    ciclo : number;
    notas : number[];
}

const estudiantes : Student[]= [
    {id : 1,
    nombre : "Juan",
    ciclo : 3,
    notas : [10,9,8,7]},
    {id : 2,
    nombre : "Lucas",
    ciclo : 3,
    notas : [17,17,18,20]},
    {id : 3,
    nombre : "Marcos",
    ciclo : 3,
    notas : [17,17,18,20]},
    {id : 4,
    nombre : "Daniel",
    ciclo : 3,
    notas : [17,17,18,20]}
];

const promedio = (notas : number[]): number =>{
    let suma = 0;
    
    notas.forEach(nota => {
        suma += nota;
    })

    return suma/notas.length;
};

const promedios = (lista: Student[]): number[] => {
    return lista.map((estudiante) => promedio(estudiante.notas));
}

const aprobados = (lista: Student[]): Student[] => {
    return lista.filter((estudiante) => promedio(estudiante.notas) >= 11);
}

const resumen = (lista: Student[]) => {
    return lista.map((estudiante) => ({
        nombre: estudiante.nombre,
        promedio: promedio(estudiante.notas),
        aprobado: promedio(estudiante.notas) >= 11
    }));
}

console.log(resumen(estudiantes));