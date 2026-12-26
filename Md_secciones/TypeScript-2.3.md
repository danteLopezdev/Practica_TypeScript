# TypeScript - 2.3: Genéricos, Utility Types y Discriminated Unions

> Continuación de TypeScript-2.2. Cubre genéricos (`<T>`), `keyof`, tipos genéricos, `Partial` / `Pick` / `Omit` y discriminated unions con chequeo `never`, con los ejercicios 11 al 15 sobre el dominio de cursos/estudiantes.

---

## 1. Base compartida

Los ejercicios usan `Curso`, `Estudiante`, `promedioEstudiante` y el guard `arrayVacioError` de las sesiones anteriores.

**`import type`:** las interfaces solo existen en compilación, así que se importan con `import type`. Los valores (funciones, constantes) se importan con `import` normal y necesitan `export` en su archivo.

```typescript
import type { Curso } from "./ejercicio1.ts";
import { cursos } from "./ejercicio11.ts";
```

**Datos de prueba:**

```typescript
const mate: Curso = { nombre: "Matematica III", creditos: 4, nota: 15 };
const esta: Curso = { nombre: "Estadistica", creditos: 3, nota: 12 };
const logica: Curso = { nombre: "Logica Digital", creditos: 3, nota: 18 };
const bd: Curso = { nombre: "Diseño de BD", creditos: 4 };
const progra: Curso = { nombre: "Programacion II", creditos: 3, nota: 19 };
const io: Curso = { nombre: "Inv. Operaciones", creditos: 4, nota: 17 };

const cursos: Curso[] = [mate, esta, logica, bd];

const estudiantes: Estudiante[] = [
  { nombre: "Dante", edad: 18, ciclo: 4, cursos: [mate, esta, logica, bd] },
  { nombre: "Ana", edad: 19, ciclo: 4, cursos: [progra, io] },
  { nombre: "Luis", edad: 18, ciclo: 3, cursos: [bd] },
];
```

---

## 2. Ejercicios resueltos

### Ejercicio 11 — Primer genérico

```typescript
const obtenerUltimo = <T>(lista: T[]): T => {
  if (lista.length === 0) {
    return arrayVacioError("El array esta vacio, no se puede hacer la operacion");
  }
  return lista[lista.length - 1];
};

console.log(obtenerUltimo(cursos));      // T = Curso
console.log(obtenerUltimo(estudiantes)); // T = Estudiante
console.log(obtenerUltimo([1, 2, 3]));   // T = number
```

**Punto clave:** `T` es un tipo que se decide al llamar la función, y TS lo infiere solo. Con `any` se corta la relación entre lo que entra y lo que sale: se pierde el autocompletado y un typo como `.nombr` compila sin quejas. Con `T`, ese typo es un error.

---

### Ejercicio 12 — `keyof` y `T[K]`

```typescript
const filtrarPorCampo = <T, K extends keyof T>(lista: T[], campo: K, valor: T[K]): T[] => {
  return lista.filter((elemento) => elemento[campo] === valor);
};

console.log(filtrarPorCampo(cursos, "creditos", 4));   // Matematica III, Diseño de BD
console.log(filtrarPorCampo(estudiantes, "ciclo", 4)); // Dante, Ana

// @ts-expect-error: "ciclo" es number, no string
console.log(filtrarPorCampo(estudiantes, "ciclo", "4"));
```

**Punto clave:** `keyof T` son los nombres de las propiedades de `T`, `K extends keyof T` obliga a que `campo` sea uno de ellos, y `T[K]` es el tipo de esa propiedad. En la última llamada, `T[K]` es `Estudiante["ciclo"]`, o sea `number`. En ejecución esa línea igual corre e imprime `[]`: los tipos solo protegen al compilar.

---

### Ejercicio 13 — Tipo genérico

```typescript
type ConPromedio<T> = T & { promedio: number };

const rankingCompleto = (estudiantes: Estudiante[]): ConPromedio<Estudiante>[] => {
  if (estudiantes.length === 0) throw new Error("El array de estudiantes esta vacio");

  return estudiantes
    .map((estudiante) => ({ ...estudiante, promedio: promedioEstudiante(estudiante) }))
    .sort((a, b) => b.promedio - a.promedio);
};

console.log(rankingCompleto(estudiantes)); // Ana 18, Dante 15, Luis 0
```

**Punto clave:** `sort` muta, pero aquí ordena el array nuevo que creó `map`, así que el original queda intacto. Reutilizar `promedioEstudiante` evita repetir el manejo de la división entre 0.

---

### Ejercicio 14 — `Partial`, `Pick` y `Omit`

```typescript
const actualizarCurso = (curso: Curso, cambios: Partial<Omit<Curso, "nombre">>): Curso => {
  return { ...curso, ...cambios };
};

const resumirCursos = (cursos: Curso[]): Pick<Curso, "nombre" | "creditos">[] =>
  cursos.map(({ nombre, creditos }) => ({ nombre, creditos }));

console.log(actualizarCurso(bd, { nota: 16 })); // con nota 16
console.log(bd);                                // sigue sin nota
console.log(resumirCursos(cursos));             // solo nombre y creditos

// @ts-expect-error: no se permite cambiar el nombre
actualizarCurso(bd, { nombre: "Otro" });
```

| Utility type | Qué hace |
|---|---|
| `Partial<T>` | Vuelve opcionales todas las propiedades |
| `Omit<T, K>` | Quita las propiedades `K` |
| `Pick<T, K>` | Se queda solo con las propiedades `K` |

**Punto clave:** los tipos no borran propiedades en ejecución. Para que `nota` desaparezca de verdad hay que construir un objeto nuevo.

---

### Ejercicio 15 — Discriminated union y `never`

```typescript
type EstadoCurso =
  | { estado: "aprobado"; nota: number }
  | { estado: "desaprobado"; puntosFaltantes: number }
  | { estado: "pendiente" };

const evaluarCurso = (curso: Curso): EstadoCurso => {
  if (curso.nota === undefined) return { estado: "pendiente" };
  if (curso.nota < 14) return { estado: "desaprobado", puntosFaltantes: 14 - curso.nota };
  return { estado: "aprobado", nota: curso.nota };
};

function describir(e: EstadoCurso): string {
  switch (e.estado) {
    case "aprobado":
      return `Aprobado con ${e.nota}`;
    case "desaprobado":
      return `Desaprobado, faltan ${e.puntosFaltantes} puntos`;
    case "pendiente":
      return "Aun no hay nota cargada";
    default: {
      const imposible: never = e;
      return arrayVacioError(`Caso invalido: ${JSON.stringify(imposible)}`);
    }
  }
}

cursos.forEach((curso) => console.log(curso.nombre, "->", describir(evaluarCurso(curso))));
```

**Punto clave:** `estado` es el discriminante: dentro de cada `case`, TS sabe qué propiedades existen. Cada `case` descarta un miembro de la unión y en el `default` queda `never`. Si se agrega `{ estado: "retirado" }` sin su `case`, ese miembro no cabe en `never` y TS marca el error antes de ejecutar.

**Nota:** `curso.nota === undefined` es la comprobación correcta; `!curso.nota` trataría una nota de 0 como pendiente.

---

## 3. Errores/detalles comunes detectados en esta sesión

| Detalle | Explicación |
|---|---|
| Parámetro del `filter` llamado `T` | Funciona, pero se confunde con el tipo genérico `T`. Mejor `elemento`. |
| División entre 0 en el ranking | Un estudiante sin notas daba `NaN` (`0 / 0`). |
| Preguntar `acumulado === 0` en vez de la cantidad | El problema es dividir entre cero cursos, no que las notas sumen cero. |
| Variable `Estudiante` en el `for` | Mismo nombre que la interface; las variables van en minúscula. |
| `for` + `push` para transformar | Si entra un elemento y sale otro, `map` es más directo. |
| Copiar propiedades una por una | El spread `{ ...estudiante, promedio }` sigue funcionando si la interface crece. |
| `default` que solo lanza error | Avisa en ejecución, no al compilar. El chequeo con `never` avisa antes. |
| Ejecutar sin revisar tipos | Herramientas como `tsx` o Node solo borran los tipos; usar `npx tsc --noEmit`. |

---

## 4. Siguiente bloque sugerido

- **Clases y POO en TypeScript:** `public`, `private`, `readonly`, `implements`.
- **Clases genéricas**, por ejemplo un `Repositorio<T>` con métodos para agregar, buscar y eliminar.
- **Type guards personalizados** (`valor is Curso`).
