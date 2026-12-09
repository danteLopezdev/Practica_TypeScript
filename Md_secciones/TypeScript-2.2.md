# TypeScript - 2.2: Funciones Tipadas con Retorno de Arrays

> Continuación de TypeScript-2. Cubre funciones que retornan `Array<T>`, tuplas tipadas, tipado contextual e intersecciones dentro de arrays, con ejercicios resueltos sobre el dominio de cursos/estudiantes.

---

## 1. Patrón de guardia reutilizable (`never`)

Antes de resolver los ejercicios, se definió una función guard compartida entre archivos:

```typescript
export const arrayVacioError = (mensaje: string): never => {
    throw new Error(mensaje);
};
```

**Punto clave:** el tipo de retorno `never` indica que la función nunca termina normalmente (siempre lanza). Aunque en runtime el `throw` corta la ejecución con o sin `return` delante, escribir `return arrayVacioError(...)` es buena práctica: dado que `never` es compatible con cualquier tipo de retorno esperado, TS no se queja en ningún caso, pero el `return` deja explícito para quien lee el código que la función termina ahí mismo, sin ambigüedad.

---

## 2. Ejercicios resueltos

### Ejercicio 6 — Filtrar y retornar `Curso[]`

```typescript
let cursosAprobados = (cursos: Array<Curso>): Array<Curso> => {
    if (cursos.length == 0) {
        return arrayVacioError("Este array de Curso esta vacio");
    }
    return cursos.filter(curso => curso.nota !== undefined && curso.nota >= 14);
};
```

**Punto clave:** `filter` no muta el array original, retorna uno nuevo — la forma correcta de "seleccionar" elementos sin efectos secundarios.

---

### Ejercicio 7 — Transformar `Estudiante[]` a `string[]`

```typescript
const nombresConCicloActual = (estudiantes: Array<Estudiante>, ciclo: number): Array<string> => {
    if (estudiantes.length == 0) {
        return arrayVacioError("El array estudiante esta vacio");
    }
    const estudiantes_actuales = estudiantes.filter((estudiante: Estudiante) => estudiante.ciclo == ciclo);
    return estudiantes_actuales.map((estudiante: Estudiante) => estudiante.nombre);
};
```

**Punto clave:** `filter` → `map` encadenados es el patrón idiomático cuando se necesita primero reducir el conjunto y luego transformar cada elemento a otro tipo de dato.

---

### Ejercicio 8 — Retorno con unión de literales dentro del array

```typescript
type Veredicto = "Excelente" | "Bueno" | "En riesgo";

const veredictosDeGrupo = (estudiantes: Array<Estudiante>): Array<Veredicto> => {
    if (estudiantes.length == 0) {
        return arrayVacioError("El array de estudiantes esta vacio");
    }
    const promedios_estudiantes: Array<number> = estudiantes.map(promedioEstudiante);
    const veredictos: Array<Veredicto> = promedios_estudiantes.map((promedio: number) => {
        if (promedio >= 18) return "Excelente";
        else if (promedio >= 13) return "Bueno";
        else return "En riesgo";
    });
    return veredictos;
};
```

**Punto clave:** anotar explícitamente `const veredictos: Array<Veredicto> = ...` obliga a TS a verificar que cada `return` dentro del `map` sea uno de los literales exactos definidos en el tipo unión. Sin esa anotación, TS habría inferido `string[]` en vez de `Veredicto[]`, perdiendo la seguridad de tipos (un typo como `"excelente"` en minúscula no se habría detectado).

---

### Ejercicio 9 — Array de objetos intersectados

```typescript
type ConId = { id: number };

const asignarIds = (estudiantes: Array<Estudiante>): Array<Estudiante & ConId> => {
    if (estudiantes.length == 0) {
        return arrayVacioError("Este array de estudiantes esta vacio");
    }
    return estudiantes.map((estudiante: Estudiante, index) => {
        const idGenerado: number = index + 1;
        return { ...estudiante, id: idGenerado };
    });
};
```

**Punto clave:** el spread `{...estudiante, id: idGenerado}` crea una copia nueva del objeto en vez de mutar el original — esencial cuando se trabaja con arrays de objetos y se quiere evitar efectos secundarios sobre los datos de entrada. `map` con segundo parámetro (`index`) permite generar valores derivados de la posición del elemento.

---

### Ejercicio 10 — Array de tuplas (`[string, number][]`) con `sort`

```typescript
const rankingPorPromedio = (estudiantes: Estudiante[]): [string, number][] => {
    if (estudiantes.length == 0) {
        return arrayVacioError("Este array de estudiantes esta vacio");
    }

    const promedios_estudiantes: Array<number> = estudiantes.map((estudiante: Estudiante) =>
        promedioEstudiante(estudiante)
    );

    type conPromedio = { promedio: number };
    type estudianteConPromedio = Estudiante & conPromedio;

    const copia_estudiantes = estudiantes.map((estudiante: Estudiante, index) => {
        const copia_estudiante: estudianteConPromedio = { ...estudiante, promedio: promedios_estudiantes[index] };
        return copia_estudiante;
    });

    type estudianteTupla = [string, number];

    const selectNombrePromedio: estudianteTupla[] = copia_estudiantes.map((estudiante: estudianteConPromedio) => {
        return [estudiante.nombre, estudiante.promedio];
    });

    selectNombrePromedio.sort((a: estudianteTupla, b: estudianteTupla) => b[1] - a[1]);

    return selectNombrePromedio;
};
```

**Punto clave — tipado contextual:** al escribir `return [estudiante.nombre, estudiante.promedio]` dentro de un `map`, TS normalmente infiere el resultado como `(string | number)[]` (array genérico, no tupla). Pero como la constante `selectNombrePromedio` está anotada como `estudianteTupla[]`, TS propaga ese tipo esperado hacia adentro del callback y fuerza al literal `[a, b]` a comportarse como tupla `[string, number]`. Sin esa anotación, el `sort` con `b[1] - a[1]` habría fallado, porque `b[1]` sería de tipo `string | number`, no `number` puro.

**Sort descendente:** `(a, b) => b[1] - a[1]` ordena de mayor a menor promedio. Recordar que `sort()` sin comparador ordena los elementos como strings (alfabéticamente), no numéricamente — por eso el comparador explícito es obligatorio aquí.

**Camino alternativo (más corto):** como `promedios_estudiantes` queda alineado por índice con `estudiantes`, se puede ir directo a la tupla sin pasar por el tipo intersectado `estudianteConPromedio`:

```typescript
const ranking: estudianteTupla[] = estudiantes.map((estudiante, index) => {
    return [estudiante.nombre, promedios_estudiantes[index]];
});
```

Ambos caminos son válidos: el más largo practica intersección + tupla en una sola solución; el corto es más directo cuando no se necesita cargar el promedio como propiedad del objeto.

---

## 3. Errores/detalles comunes detectados en esta sesión

| Detalle | Explicación |
|---|---|
| `arrayVacioError(...)` sin `return` delante | Funciona en runtime (el `throw` corta la ejecución igual), pero omitir el `return` deja el flujo menos explícito para quien lee el código. Como `never` es compatible con cualquier tipo de retorno, TS no lo marca como error en ningún caso — la corrección es de claridad, no de tipos. |
| `map` infiere `(string \| number)[]` en vez de tupla | Al retornar un literal `[a, b]` dentro de un `map` sin anotar el tipo de la variable destino, TS generaliza a array, no tupla. Anotar explícitamente el tipo de retorno esperado (`estudianteTupla[]`) activa el tipado contextual y corrige la inferencia. |
| `sort()` sin comparador ordena como string | Para ordenar tuplas o números correctamente de mayor a menor, se necesita un comparador explícito, ej. `(a, b) => b[1] - a[1]`. |
| Tipo intersectado innecesario | Crear un tipo `Estudiante & { promedio: number }` para luego extraer solo dos campos a una tupla es válido pero no siempre necesario — si ya se tiene un array paralelo alineado por índice, se puede mapear directo sin el paso intermedio. |
| Inconsistencia en el uso del guard | Al reutilizar `arrayVacioError` entre archivos, vale la pena aplicarlo de forma consistente en todas las funciones del mismo estilo (se detectó una omisión puntual en una primera versión del Ejercicio 10, corregida después). |

---

## 4. Siguiente bloque sugerido

- **Genéricos (`<T>`)** — generalizar patrones ya usados en esta sesión, por ejemplo:
  - `ConPromedio<T> = T & { promedio: number }` (generalización del Ejercicio 10)
  - Una función `arrayVacioError` genérica o una función `filtrarPorCampo<T>` reutilizable para cualquier entidad, no solo `Curso` o `Estudiante`.
- Utility types (`Partial`, `Pick`, `Omit`) aplicados sobre `Estudiante` o `Curso`.
- Type guards personalizados y discriminated unions más complejas.
