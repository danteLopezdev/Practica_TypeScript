# TypeScript - 1: Fundamentos

> Enfocado para alguien que ya domina JavaScript avanzado. Nos concentramos en lo que TypeScript añade sobre JS: el sistema de tipos.

---

## 1. ¿Qué es TypeScript?

Es un superset de JavaScript que añade tipado estático opcional. El código TS se compila ("transpila") a JS plano antes de correr en el navegador o Node. Todo JS válido es TS válido — la diferencia es que TS avisa de errores en tiempo de desarrollo (no en runtime).

```bash
npm install -g typescript
tsc archivo.ts   # compila a archivo.js
```

En proyectos reales normalmente no se usa `tsc` directo, sino bundlers (Vite, webpack) o `ts-node` para ejecutar directo.

---

## 2. Tipos básicos

```typescript
let nombre: string = "Dante";
let edad: number = 18;
let esEstudiante: boolean = true;
let notas: number[] = [17, 18, 16];
let notas2: Array<number> = [17, 18, 16]; // sintaxis genérica, equivalente

let cualquierCosa: any = "evitar esto"; // apaga el chequeo de tipos
let desconocido: unknown = fetchData(); // "any" seguro, obliga a verificar antes de usar

let indefinido: undefined = undefined;
let nulo: null = null;

function noRetornaNada(): void {
  console.log("no hay return");
}

function siempreFalla(): never {
  throw new Error("esto nunca termina normalmente");
}
```

**`any` vs `unknown`:** `any` desactiva el chequeo por completo (peligroso). `unknown` obliga a verificar el tipo antes de operar con el valor:

```typescript
let val: unknown = "hola";
val.toUpperCase(); // ❌ error, TS no sabe qué tipo es
if (typeof val === "string") {
  val.toUpperCase(); // ✅ ahora sí, TS "estrechó" el tipo
}
```

---

## 3. Inferencia de tipos

No es necesario anotar todo — TS infiere el tipo del valor asignado:

```typescript
let x = 5; // TS infiere: number
x = "hola"; // ❌ error, ya es number
```

**Regla práctica:** anotar tipos en parámetros de función y retornos; dejar que TS infiera en variables locales cuando el valor es obvio.

---

## 4. Funciones tipadas

```typescript
function sumar(a: number, b: number): number {
  return a + b;
}

// Parámetros opcionales (van al final)
function saludar(nombre: string, saludo?: string): string {
  return `${saludo ?? "Hola"}, ${nombre}`;
}

// Valores por defecto
function crear(nombre: string, edad: number = 18) {
  return { nombre, edad };
}

// Arrow functions
const multiplicar = (a: number, b: number): number => a * b;

// Rest parameters
function sumarTodos(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}
```

---

## 5. Ejercicios resueltos

### Ejercicio 1 — Validador de notas (tipos básicos + arrays)

Con manejo de array vacío usando `never`:

```typescript
function lanzarError(mensaje: string): never {
    throw new Error(mensaje);
}

let calcularPromedio = (notas: Array<number>): number => {
    if (notas.length === 0) {
        lanzarError("No se puede calcular el promedio de un array vacío");
    }
    let suma: number = 0;
    for (let i: number = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}

let clasificarEstudiante = (promedio: number): string => {
    let veredicto: string;
    if (promedio >= 17) {
        veredicto = "Excelente";
    } else if (promedio >= 14) {
        veredicto = "Bueno";
    } else {
        veredicto = "En riesgo";
    }
    return veredicto;
}

let notasDanny: Array<number> = [18, 17, 16, 19, 20];
let promedioDanny: number = calcularPromedio(notasDanny);
let clasificacionDanny: string = clasificarEstudiante(promedioDanny);
console.log(clasificacionDanny);
```

**Punto clave:** una función con retorno `never` (que siempre lanza) permite que el código después del `if` sea alcanzable sin que TS se queje de un posible camino sin `return`.

---

### Ejercicio 2 — Narrowing con `unknown`

```typescript
const datosCrudos: Array<unknown> = ["Dante", 18, true, "Algoritmia", 17.42];
const datoProcesar: unknown = datosCrudos[1];

let procesarDato = (dato: unknown): string => {
    let descriptivo: string;
    if (typeof dato === "number") {
        dato += 10;
        descriptivo = "Este dato es un number";
    } else if (typeof dato === "string") {
        dato += " Hola";
        descriptivo = "Este dato es un string";
    } else if (typeof dato === "boolean") {
        dato = !dato;
        descriptivo = "Este dato es un boolean";
    } else {
        descriptivo = "Tipo no reconocido";
    }
    return descriptivo;
}

console.log(procesarDato(datoProcesar));
```

**Punto clave:** dentro de cada rama del `if`, TS "estrecha" el tipo `unknown` al tipo verificado por `typeof`. Es mejor hacer el chequeo exhaustivo (verificar `boolean` explícitamente) en vez de asumirlo por descarte en el `else` final.

---

### Ejercicio 3 — Funciones con parámetros opcionales y default

```typescript
const curso_1: { nombre: string, creditos: number, nota: number | undefined } = {
    nombre: "Algoritmia",
    creditos: 4,
    nota: undefined
};

const curso_2: { nombre: string, creditos: number, nota: number } = {
    nombre: "Matematica 3",
    creditos: 4,
    nota: 17
};

const curso_3: { nombre: string, creditos: number, nota: number } = {
    nombre: "Diseño de Base de Datos",
    creditos: 3,
    nota: 19
};

let registrarCurso = (nombre: string, nota?: number, creditos: number = 4): string => {
    return `${nombre} (${creditos} creditos) - ${nota !== undefined ? 'Nota: ' + nota : 'Sin calificar'}`;
}

const curso1 = registrarCurso(curso_1.nombre, curso_1.nota);
const curso2 = registrarCurso(curso_2.nombre, curso_2.nota);
const curso3 = registrarCurso(curso_3.nombre, curso_3.nota, curso_3.creditos);
console.log(curso1);
console.log(curso2);
console.log(curso3);
```

**Punto clave — orden de parámetros:** en JS/TS no se puede "saltar" un parámetro posicional dejándolo vacío. El orden `(nombre, nota?, creditos = 4)` tiene sentido si el caso de uso más común es dar la nota y rara vez cambiar los créditos. La solución más flexible para evitar este dilema por completo es usar un **objeto como parámetro único**:

```typescript
function registrarCurso(opciones: { nombre: string; creditos?: number; nota?: number }): string {
    const { nombre, creditos = 4, nota } = opciones;
    return `${nombre} (${creditos} creditos) - ${nota !== undefined ? 'Nota: ' + nota : 'Sin calificar'}`;
}

registrarCurso({ nombre: "Curso X", nota: 5 });
registrarCurso({ nombre: "Curso Y", creditos: 5 });
```

Con objetos, el orden deja de importar porque se accede por nombre.

---

### Ejercicio 4 — Rest parameters + inferencia de retorno

```typescript
function esNotaAprobatoria(nota: number): boolean {
    return nota >= 14;
}

let resumenCiclo = (...notas: number[]) => {
    let total = 0;
    notas.forEach(nota => {
        total += nota;
    });

    let promedio = total / notas.length;
    let promedio_aprox = Number(promedio.toFixed(2));

    let mejorNota = notas.reduce((max: number, a: number) => {
        return max > a ? max : a;
    });

    let peorNota = notas.reduce((min: number, a: number) => {
        return min < a ? min : a;
    });

    let aprobadas = notas.filter(esNotaAprobatoria).length;

    return { total, promedio: promedio_aprox, mejorNota, peorNota, notasAprobadas: aprobadas };
}

let ciclo1 = resumenCiclo(18, 19, 17, 14, 17, 16);
console.log(ciclo1);
```

**Punto clave:** sin anotar el tipo de retorno, TS lo infiere completo a partir del objeto devuelto: `{ total: number; promedio: number; mejorNota: number; peorNota: number; notasAprobadas: number }`. También se puede pasar una función con la firma correcta directo a `filter` (`notas.filter(esNotaAprobatoria)`) sin envolverla en un arrow function.

---

### Ejercicio 5 — Refactor de `any` a tipado estricto

```typescript
function calcularPromedio(notas: number[]): number {
    return notas.reduce((suma: number, a: number) => suma + a) / notas.length;
}

function procesarEstudiante(data: { nombre: string; notas: Array<number> }): { nombre: string; promedio: number; aprobado: boolean } {
    const promedio = calcularPromedio(data.notas);
    return {
        nombre: data.nombre,
        promedio,
        aprobado: promedio >= 14
    };
}
```

**Punto clave:** evitar `any` obliga a definir tipos explícitos de entrada y salida. Además, reutilizar una función ya tipada (`calcularPromedio`) evita repetir el cálculo del promedio dos veces — el tipado fuerte da la confianza de que el reuso encaja sin fricción.

---

## 6. Errores/detalles comunes detectados en la sesión

| Detalle | Explicación |
|---|---|
| `!=` vs `!==` | `!=` funciona para comparar con `undefined`, pero `!==` es preferido en TS/JS moderno para evitar coerción implícita. |
| Cálculo repetido | Calcular la misma expresión (ej. promedio) dos veces en vez de guardarla en una variable/función reusable. |
| `else` por descarte vs. exhaustivo | Asumir el último tipo por eliminación (`else` = boolean) en vez de verificarlo explícitamente con `typeof`. |
| Orden de parámetros opcionales/default | Un parámetro con default cuenta como "opcional" para efectos de orden; pensar cuál se omite con más frecuencia. Alternativa robusta: objeto de opciones. |
| Anotar todo por hábito | Anotar tipos obvios por inferencia (ej. `let promedio = ...`) no es error, pero no es idiomático en TS — se prefiere dejar inferir en variables locales. |

---

## 7. Siguiente bloque sugerido

- `interface` y `type` — los objetos inline usados en los ejercicios 3 y 5 son candidatos directos para volverse interfaces reusables.
- Uniones de tipos (`string | number`) — conecta directo con el narrowing practicado en el ejercicio 2.
