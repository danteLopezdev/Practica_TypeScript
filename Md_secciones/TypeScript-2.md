# TypeScript - 2: Interfaces, Type, Uniones e Intersecciones

> Continuación de TypeScript-1. Cubre `interface`, `type`, uniones (`|`) e intersecciones (`&`), con ejercicios resueltos sobre el dominio de cursos/estudiantes.

---

## 1. `interface` — nombrar la forma de un objeto

Le pone nombre a una forma de objeto reutilizable, en vez de escribirla inline cada vez.

```typescript
interface Curso {
  nombre: string;
  creditos: number;
  nota?: number; // propiedad opcional
}
```

**Propiedades readonly** — no se pueden reasignar después de creado el objeto:

```typescript
interface ReporteCiclo {
  readonly codigoEstudiante: string;
  // ...
}
```

Al intentar reasignar una propiedad `readonly`, TypeScript marca: *"Cannot assign to '...' because it is a read-only property"*. Es distinto de `const` — `const` aplica a la variable completa, `readonly` aplica a una sola propiedad dentro del objeto.

**Extender interfaces (`extends`)** — herencia de forma de objeto:

```typescript
interface Persona {
  nombre: string;
  edad: number;
}

interface Estudiante extends Persona {
  ciclo: number;
  cursos: Curso[];
}
```

`Estudiante` termina teniendo todas las propiedades de `Persona` más las suyas propias.

---

## 2. `type` — alias de tipo, más general

A diferencia de `interface`, `type` puede nombrar cualquier tipo: primitivos, uniones, funciones, no solo objetos.

```typescript
type ID = string | number;
type Comparador = (a: number, b: number) => boolean;
```

**`interface` vs `type`:**
- `interface` solo describe objetos, pero se puede "reabrir" (declararla dos veces y TS las fusiona); es la convención para formas de objeto/clases.
- `type` es más flexible (uniones, intersecciones, tuplas) pero no se puede reabrir.
- Regla práctica: `interface` para formas de objetos, `type` para uniones/intersecciones/alias de funciones.

---

## 3. Uniones de tipos (`|`)

Un valor puede ser uno de varios tipos concretos. TS permite narrowing preciso con `typeof`:

```typescript
function formatearCodigo(valor: string | number): string {
  if (typeof valor === "number") {
    return valor.toString().padStart(3, "0");
  } else {
    return valor.toUpperCase();
  }
}
```

Con una unión de solo dos tipos, cubrir ambas ramas con `if/else` hace que TS sepa que no queda ningún caso restante — un `else` adicional "por si acaso" sería código muerto.

**Unión de literales** — restringe un valor a un conjunto fijo de strings/valores exactos:

```typescript
type Veredicto = "Excelente" | "Bueno" | "En riesgo";

function clasificar(promedio: number): Veredicto {
  if (promedio >= 17) return "Excelente";
  if (promedio >= 14) return "Bueno";
  return "En riesgo";
}
```

Más seguro que retornar `string` genérico: TS marca error si escribes un valor fuera del conjunto permitido (ej. un typo).

---

## 4. Intersección de tipos (`&`)

Combina dos o más tipos en uno solo: el resultado tiene **todas** las propiedades de cada tipo combinado.

```typescript
type ConId = { id: number };
type DatosContacto = { correo: string; telefono?: string };

type EstudianteCompleto = Estudiante & ConId & DatosContacto;
```

**Caso conflictivo:** si dos tipos intersectados definen la misma propiedad con tipos primitivos distintos (ej. uno dice `id: number` y otro `id: string`), TS resuelve esa propiedad como `number & string`. Como ningún valor puede ser `number` y `string` a la vez, la propiedad se vuelve del tipo `never` — es decir, imposible de rellenar con cualquier valor. Una intersección mal pensada puede volver un tipo entero inusable sin que sea obvio a simple vista.

---

## 5. Ejercicios resueltos

### Ejercicio 1 — Interface básica con propiedad opcional

```typescript
interface Curso {
  nombre: string;
  creditos: number;
  nota?: number;
}

let estaAprobado = (curso: Curso): boolean => {
  let veredicto: boolean;
  if (curso.nota !== undefined && curso.nota >= 14) {
    veredicto = true;
  } else {
    veredicto = false;
  }
  return veredicto;
};

const curso1: Curso = { nombre: "Matematica III", creditos: 4 };
const curso2: Curso = { nombre: "Lenguaje de programacion II", creditos: 3, nota: 19 };

console.log(estaAprobado(curso1));
console.log(estaAprobado(curso2));
```

**Punto clave:** verificar `nota !== undefined` antes de comparar evita operar sobre `undefined` cuando la propiedad opcional no está presente.

---

### Ejercicio 2 — Extender interfaces + filtrar/transformar array de objetos

```typescript
interface Persona {
  nombre: string;
  edad: number;
}

interface Estudiante extends Persona {
  ciclo: number;
  cursos: Curso[];
}

let promedioEstudiante = (student: Estudiante): number => {
  let promedio_aprox: number;
  let cursos_conNota = student.cursos.filter((curso) => curso.nota !== undefined);

  if (cursos_conNota.length === 0) {
    return 0; // evita división entre 0 (NaN)
  }

  let notas = cursos_conNota.map((curso) => curso.nota);
  let suma = 0;
  notas.forEach((nota) => {
    suma += nota ?? 0;
  });

  let promedio = suma / cursos_conNota.length;
  promedio_aprox = Number(promedio.toFixed(2));
  return promedio_aprox;
};
```

**Punto clave:** el flujo `filter` → `map` → `forEach`/`reduce` es la forma idiomática de: (1) quedarse solo con los elementos que cumplen una condición, (2) transformar cada elemento a otro tipo de dato, (3) combinar todo en un solo valor. Cada método tiene un rol distinto: `filter` no transforma, `map` no reduce cantidad, `reduce`/`forEach` no filtra. Siempre verificar el caso borde de array vacío antes de dividir.

---

### Ejercicio 3 — Unión de literales + readonly

```typescript
type Veredicto = "Excelente" | "Bueno" | "En riesgo";

interface ReporteCiclo {
  readonly codigoEstudiante: string;
  ciclo: number;
  promedio: number;
  veredicto: Veredicto;
}

let generarReporte = (student: Estudiante): ReporteCiclo => {
  let promedio: number = promedioEstudiante(student);
  let veredict: Veredicto;

  if (promedio >= 17) {
    veredict = "Excelente";
  } else if (promedio >= 14) {
    veredict = "Bueno";
  } else {
    veredict = "En riesgo";
  }

  return {
    codigoEstudiante: `${student.nombre}${student.edad}${student.ciclo}`,
    ciclo: student.ciclo,
    promedio: promedio,
    veredicto: veredict,
  };
};
```

**Punto clave:** intentar reasignar `codigoEstudiante` en un `ReporteCiclo` ya creado marca el error *"Cannot assign to 'codigoEstudiante' because it is a read-only property"* — confirma que `readonly` se aplica en tiempo de compilación.

---

### Ejercicio 4 — Intersección de tipos (`&`)

```typescript
type ConId = { id: number };
type DatosContacto = { correo: string; telefono?: string };
type EstudianteCompleto = Estudiante & ConId & DatosContacto;

const estudiante1Completo: EstudianteCompleto = {
  nombre: "Dante",
  edad: 18,
  ciclo: 4,
  cursos: [curso1, curso2],
  id: 100192140,
  correo: "100192140@cientifica.edu.pe",
  telefono: "934567980",
};

const { id, correo: correoEstudiante } = estudiante1Completo;
console.log(id, correoEstudiante);
```

**Punto clave:** destructuring permite extraer solo las propiedades necesarias de un objeto, incluso renombrándolas (`correo: correoEstudiante`). Si dos tipos intersectados con `&` tuvieran una misma propiedad con tipos primitivos incompatibles, esa propiedad resultaría en `never` (ver sección 4).

---

### Ejercicio 5 — Unión de tipos no-literal (`string | number`)

```typescript
let formatearCodigo = (valor: string | number): string => {
  if (typeof valor === "number") {
    return valor.toString().padStart(3, "0");
  } else {
    let valor_mayusculas: string = valor.toUpperCase();
    return valor_mayusculas;
  }
};

console.log(formatearCodigo(5));   // "005"
console.log(formatearCodigo(42));  // "042"
console.log(formatearCodigo("abc")); // "ABC"
```

**Punto clave:** `.padStart(longitud, relleno)` rellena un string por la izquierda hasta alcanzar la longitud dada. Con una unión de solo dos tipos cubierta por `if/else`, un tercer `else` "por si acaso" es código muerto — TS ya sabe que no queda ningún caso sin cubrir.

---

## 6. Errores/detalles comunes detectados en esta sesión

| Detalle | Explicación |
|---|---|
| Confundir `Array<number>` con `Array<Curso>` | Cambiar el tipo del array evita accidentalmente el problema real que el ejercicio buscaba practicar (filtrar objetos por una propiedad opcional). |
| Usar una variable sin declararla (`suma`) | JS/TS no puede acumular sobre una variable que no existe — debe declararse e inicializarse antes del loop/forEach. |
| `curso.nota` sigue siendo `number \| undefined` después de `.filter()` | TS no "recuerda" que ya filtraste; sigue exigiendo manejar el `undefined` (con `??`, `!`, etc.) al usar la propiedad opcional. |
| División entre 0 tras filtrar (`NaN`) | Si el array filtrado queda vacío, dividir la suma (que sería 0) entre 0 da `NaN` — hay que manejar ese caso explícitamente antes de dividir. |
| `switch` sin `break` (fallthrough) | Puede dar el resultado correcto "por accidente" en un caso puntual, pero no escala ni es explícito — preferible usar un método directo como `.padStart()`. |
| `else` final cubriendo un caso ya imposible | Cuando una unión de tipos está completamente cubierta por las ramas anteriores, un `else`/rama extra es código muerto. |
| Intersección (`&`) con propiedades en conflicto | Mismo nombre de propiedad con tipos primitivos distintos en dos tipos intersectados → la propiedad resultante es `never` (imposible de rellenar). |

---

## 7. Siguiente bloque sugerido (Sesión 3)

- **Genéricos (`<T>`)** — funciones e interfaces reutilizables para cualquier tipo (ej. una función `filtrarPorCampo<T>` genérica en vez de una específica para `Curso`).
- Utility types (`Partial`, `Pick`, `Omit`) — transformaciones comunes sobre interfaces existentes.
- Type guards personalizados y discriminated unions más complejas.
